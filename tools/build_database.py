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
    "city", "scene", "season", "structure", "triangles", "imageCount", "preview", "detail",
)

SCHEMA = """
CREATE TABLE category (id TEXT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE asset (
    id TEXT PRIMARY KEY, category TEXT NOT NULL REFERENCES category(id),
    name TEXT NOT NULL, description TEXT NOT NULL, origin TEXT NOT NULL, author TEXT NOT NULL,
    license TEXT NOT NULL, licenseUrl TEXT NOT NULL, url TEXT NOT NULL, format TEXT NOT NULL,
    bytes INTEGER NOT NULL CHECK(bytes > 0), hash TEXT NOT NULL UNIQUE CHECK(length(hash)=64),
    file TEXT NOT NULL, review TEXT NOT NULL, viewNote TEXT, city TEXT, scene TEXT,
    season TEXT, structure TEXT, triangles INTEGER, imageCount INTEGER,
    preview TEXT NOT NULL, detail TEXT, record_json TEXT NOT NULL CHECK(json_valid(record_json))
);
CREATE TABLE generator (
    asset_id TEXT PRIMARY KEY REFERENCES asset(id), archive TEXT NOT NULL,
    sha256 TEXT NOT NULL CHECK(length(sha256)=64), entry TEXT NOT NULL, recipe_id TEXT NOT NULL
);
CREATE TABLE metadata (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE INDEX by_category_review ON asset(category, review);
CREATE INDEX by_scene ON asset(city, scene);
CREATE VIEW inventory AS SELECT category.id AS category, category.name,
    count(asset.id) AS total,
    count(CASE WHEN asset.review='推荐近景' THEN 1 END) AS close_up,
    count(generator.asset_id) AS rebuildable
    FROM category LEFT JOIN asset ON category.id=asset.category
    LEFT JOIN generator ON generator.asset_id=asset.id GROUP BY category.id, category.name;
"""

def build(catalog, output):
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
                ("schema_version", "1"), ("catalog_sha256", hashlib.sha256(raw).hexdigest()),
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
    args = parser.parse_args()
    build(args.catalog, args.out)
