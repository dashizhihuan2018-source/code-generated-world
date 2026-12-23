"""Check that each published model and recipe belongs to its category repository."""
import json
import sys
import re

from category_storage import CATEGORIES, raw_ref, repository
from publish_category_catalog import file_refs


def verify(rows):
    for row in rows:
        creator = row.get("author", "")
        original = row.get("origin") == "generated" or (
            row.get("origin") == "derived"
            and re.search(r"代码生成世界|code generated world", creator, re.I)
        )
        if original or row.get("authorization"):
            link = row.get("authorization", "")
            if not (link.startswith("https://github.com/dashizhihuan2018-source/code-generated-world/issues/new?")
                    and row.get("number") and row["number"] in link and "授权" in row["license"]):
                raise ValueError(f"原创模型缺少按编号申请授权的入口 {row['id']}")
            if any(row.get(key) for key in ("generator", "sourceArchive", "editor")):
                raise ValueError(f"原创模型不得公开源码入口 {row['id']}")
        category = row["category"]
        if category not in CATEGORIES:
            raise ValueError(f"未知分类 {category}")
        for url, _, _ in file_refs(row):
            ref = raw_ref(url)
            if not ref or ref[0] != repository(category):
                raise ValueError(f"资源未路由到对应分类仓库 {row['id']} {url}")


if __name__ == "__main__":
    verify(json.load(sys.stdin))
