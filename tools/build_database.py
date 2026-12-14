"""Build the portable SQLite edition of the published model catalog."""
import argparse
import hashlib
import json
import os
import sqlite3
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GROUPS = {
    "trees": "树木", "vehicles": "车辆", "people": "人物", "props": "街道配景",
    "weather": "天气", "water": "水体", "animals": "动物", "buildings": "建筑",
    "roads": "道路与地形",
}
FIELDS = (
    "id", "category", "name", "description", "origin", "author", "license",
    "licenseUrl", "url", "format", "bytes", "hash", "file", "review", "viewNote",
    "city", "scene", "season", "structure", "triangles", "imageCount", "preview", "detail", "number",
)

SCHEMA = """
CREATE TABLE scene_collection (id TEXT PRIMARY KEY, label TEXT NOT NULL);
CREATE TABLE model_scene (
    scene TEXT NOT NULL REFERENCES scene_collection(id),
    number TEXT NOT NULL REFERENCES asset(number), position INTEGER NOT NULL, topic TEXT,
    PRIMARY KEY (scene,number), UNIQUE (scene,position)
);
CREATE INDEX scenes_by_number ON model_scene(number);
CREATE TABLE category (id TEXT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE asset (
    id TEXT PRIMARY KEY, category TEXT NOT NULL REFERENCES category(id),
    name TEXT NOT NULL, description TEXT NOT NULL, origin TEXT NOT NULL, author TEXT NOT NULL,
    license TEXT NOT NULL, licenseUrl TEXT NOT NULL, url TEXT NOT NULL, format TEXT NOT NULL,
    bytes INTEGER NOT NULL CHECK(bytes > 0), hash TEXT NOT NULL UNIQUE CHECK(length(hash)=64),
    file TEXT NOT NULL, review TEXT NOT NULL, viewNote TEXT, city TEXT, scene TEXT,
    season TEXT, structure TEXT, triangles INTEGER, imageCount INTEGER,
    preview TEXT NOT NULL, detail TEXT,
    number TEXT NOT NULL UNIQUE CHECK (
        length(number)=6 AND substr(number,3) GLOB '[0-9][0-9][0-9][0-9]'
        AND substr(number,3)<>'0000' AND substr(number,1,2)=CASE category
            WHEN 'trees' THEN 'SM' WHEN 'vehicles' THEN 'CL' WHEN 'people' THEN 'RW'
            WHEN 'props' THEN 'PJ' WHEN 'weather' THEN 'TQ' WHEN 'water' THEN 'ST'
            WHEN 'animals' THEN 'DW' WHEN 'buildings' THEN 'JZ' WHEN 'roads' THEN 'DL' ELSE '' END
    ),
    record_json TEXT NOT NULL CHECK(json_valid(record_json))
);
CREATE TABLE generator (
    asset_id TEXT PRIMARY KEY REFERENCES asset(id), archive TEXT NOT NULL,
    sha256 TEXT NOT NULL CHECK(length(sha256)=64), entry TEXT NOT NULL, recipe_id TEXT NOT NULL
);
CREATE TABLE metadata (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE model_spec (
    asset_id TEXT PRIMARY KEY REFERENCES asset(id),
    triangles_all_meshes INTEGER, meshes INTEGER, primitives INTEGER, materials INTEGER,
    animations INTEGER, skins INTEGER, embedded_images INTEGER, max_known_texture_edge INTEGER,
    gltf_extensions TEXT CHECK(gltf_extensions IS NULL OR json_valid(gltf_extensions)),
    scene_triangles INTEGER, scene_mesh_instances INTEGER
);
CREATE TABLE texture_size (
    asset_id TEXT NOT NULL REFERENCES model_spec(asset_id),
    width INTEGER NOT NULL CHECK(width>0), height INTEGER NOT NULL CHECK(height>0),
    image_count INTEGER NOT NULL CHECK(image_count>0), PRIMARY KEY(asset_id,width,height)
);
CREATE INDEX by_category_review ON asset(category, review);
CREATE INDEX by_scene ON asset(city, scene);
CREATE VIEW model_by_number AS
    SELECT asset.number COLLATE NOCASE AS number, asset.name, asset.category,
           'detail' AS lod, asset.file, asset.hash AS sha256, asset.bytes,
           spec.scene_triangles AS drawn_triangles
    FROM asset JOIN model_spec AS spec ON asset.id=spec.asset_id
    UNION ALL
    SELECT asset.number COLLATE NOCASE, asset.name, asset.category,
           CASE json_extract(level.value,'$.lod') WHEN 1 THEN 'street' WHEN 2 THEN 'far' END,
           json_extract(level.value,'$.file'), json_extract(level.value,'$.hash'),
           json_extract(level.value,'$.bytes'), json_extract(level.value,'$.drawnTriangles')
    FROM asset, json_each(asset.record_json,'$.streetLOD.levels') AS level
    WHERE json_extract(level.value,'$.lod') IN (1,2);
CREATE VIEW hangzhou_rebuildable AS
    SELECT asset.number, asset.id, asset.name, asset.category, asset.scene, asset.file,
           generator.archive, generator.sha256 AS source_sha256
    FROM asset JOIN generator ON generator.asset_id=asset.id
    WHERE asset.city='杭州' AND asset.review='推荐近景'
      AND coalesce(json_extract(asset.record_json,'$.structureReview.countsIndependently'),1)=1;
CREATE VIEW inventory AS SELECT category.id AS category, category.name,
    count(asset.id) AS total,
    count(CASE WHEN asset.review='推荐近景' THEN 1 END) AS close_up,
    count(generator.asset_id) AS rebuildable,
    count(CASE WHEN asset.review='推荐近景' AND
        coalesce(json_extract(asset.record_json,'$.structureReview.countsIndependently'),1)=1
        THEN 1 END) AS distinct_close_up
    FROM category LEFT JOIN asset ON category.id=asset.category
    LEFT JOIN generator ON generator.asset_id=asset.id GROUP BY category.id, category.name;
"""

def write_specs(connection, records, raw, facts_path):
    from collections import Counter
    data = json.loads(facts_path.read_bytes())
    if data["catalog_sha256"] != hashlib.sha256(raw).hexdigest():
        raise ValueError("规格与清单版本不一致")
    profiles = data["profiles"]
    if set(profiles) != {row["id"] for row in records}:
        raise ValueError("规格与模型清单的 ID 不一致")
    for row in records:
        asset_id = row["id"]
        facts = profiles[asset_id]
        if (facts["sha256"], facts["bytes"], facts["format"]) != (row["hash"], row["bytes"], row["format"]):
            raise ValueError("模型规格指纹不符 " + asset_id)
        if row["format"] == "VDB":
            connection.execute("INSERT INTO model_spec (asset_id) VALUES (?)", (asset_id,))
            continue
        fields = ("trianglesAllMeshes", "meshes", "primitives", "materials", "animations", "skins", "embeddedImages")
        sizes = Counter(tuple(size) for size in facts["imageDimensions"])
        if sum(sizes.values()) > facts["embeddedImages"]:
            raise ValueError("已知纹理尺寸数量超出实际纹理数 " + asset_id)
        edge = max((max(size) for size in sizes), default=None)
        connection.execute("INSERT INTO model_spec VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", (
            asset_id, *(facts[key] for key in fields), edge, json.dumps(facts["extensions"]),
            facts.get("sceneTriangles"), facts.get("sceneMeshInstances"),
        ))
        connection.executemany("INSERT INTO texture_size VALUES (?,?,?,?)", (
            (asset_id, width, height, count) for (width, height), count in sorted(sizes.items())
        ))

def build(catalog, output, facts_path):
    raw = catalog.read_bytes()
    records = json.loads(raw)
    if not records:
        raise ValueError("模型清单为空")
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as tmp:
        candidate = Path(tmp) / "catalog.sqlite"
        connection = sqlite3.connect(candidate)
        try:
            connection.execute("PRAGMA foreign_keys=ON")
            connection.executescript(SCHEMA)
            connection.executemany("INSERT INTO category VALUES (?, ?)", GROUPS.items())
            connection.executemany("INSERT INTO metadata VALUES (?, ?)", [
                ("schema_version", "7"), ("catalog_sha256", hashlib.sha256(raw).hexdigest()),
                ("relative_url_base", "https://dashizhihuan2018-source.github.io/code-generated-world/"),
            ])
            placeholders = ",".join("?" for _ in range(len(FIELDS) + 1))
            for record in records:
                values = [record.get(field) for field in FIELDS]
                values.append(json.dumps(record, ensure_ascii=False, separators=(",", ":")))
                connection.execute(f"INSERT INTO asset VALUES ({placeholders})", values)
                recipe = record.get("generator")
                if recipe:
                    connection.execute("INSERT INTO generator VALUES (?, ?, ?, ?, ?)", (
                        record["id"], recipe["archive"], recipe["sha256"], recipe["entry"], recipe["id"],
                    ))
            write_specs(connection, records, raw, facts_path)
            scenes = catalog.parent / 'downloads' / 'scene-collections.json'
            if scenes.exists():
                for key, group in json.loads(scenes.read_bytes()).items():
                    connection.execute("INSERT INTO scene_collection VALUES (?,?)", (key, group['label']))
                    numbers = group['numbers']
                    if not numbers or set(group.get('topics', {})) - set(numbers):
                        raise ValueError(f"场景成员不完整 {key}")
                    for name, ids in group.get('sets', {}).items():
                        if not ids or len(ids) != len(set(ids)) or set(ids) - set(numbers):
                            raise ValueError(f"组合编号重复或越界 {key} {name}")
                    connection.executemany("INSERT INTO model_scene VALUES (?,?,?,?)", (
                        (key, number, i, group.get('topics', {}).get(number))
                        for i, number in enumerate(numbers)
                    ))
            connection.commit()
            restored = [json.loads(row[0]) for row in connection.execute("SELECT record_json FROM asset ORDER BY rowid")]
            if restored != records or connection.execute("PRAGMA integrity_check").fetchone() != ("ok",):
                raise ValueError("SQLite 完整性或往返校验失败")
        finally:
            connection.close()
        os.replace(candidate, output)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--catalog", type=Path, default=ROOT / "catalog.json")
    parser.add_argument("--out", type=Path, default=ROOT / "downloads/catalog.sqlite")
    parser.add_argument("--facts", type=Path, default=ROOT / "downloads/model-facts.json")
    args = parser.parse_args()
    build(args.catalog, args.out, args.facts)
