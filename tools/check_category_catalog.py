"""Check that each published model and recipe belongs to its category repository."""
import json
import sys

from category_storage import CATEGORIES, raw_ref, repository
from publish_category_catalog import file_refs


def verify(rows):
    for row in rows:
        category = row["category"]
        if category not in CATEGORIES:
            raise ValueError(f"未知分类 {category}")
        for url, _, _ in file_refs(row):
            ref = raw_ref(url)
            if not ref or ref[0] != repository(category):
                raise ValueError(f"资源未路由到对应分类仓库 {row['id']} {url}")


if __name__ == "__main__":
    verify(json.load(sys.stdin))
