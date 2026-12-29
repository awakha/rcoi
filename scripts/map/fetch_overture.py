"""Скачивает открытые данные карты Чеченской Республики из Overture Maps.

Overture собирает дороги, воду и населённые пункты на основе OpenStreetMap (лицензия ODbL).
Каждый слой сохраняется строками GeoJSON в указанную папку, дальше их собирает build.sh.

Запуск: python fetch_overture.py <папка>
"""

import json
import os
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pyarrow.compute as pc
import pyarrow.dataset as ds
import pyarrow.fs as fs
from shapely import from_wkb
from shapely.geometry import mapping

RELEASE = "2026-12-16.0"
BUCKET = "overturemaps-us-west-2"
WEST, SOUTH, EAST, NORTH = 44.6, 42.3, 46.95, 44.15

ROADS = {
    "motorway": "major",
    "trunk": "major",
    "primary": "major",
    "secondary": "middle",
    "tertiary": "middle",
    "residential": "minor",
    "unclassified": "minor",
    "living_street": "minor",
}


def primary_name(names):
    """Русское название, если оно есть, иначе основное"""
    if not names:
        return None
    common = dict(names.get("common") or [])
    return common.get("ru") or names.get("primary")


def road(row):
    kind = ROADS.get(row["class"])
    return kind and {"kind": kind, "name": primary_name(row["names"])}


def water(row):
    if row["subtype"] in ("ocean", "physical"):
        return None
    return {"kind": row["subtype"], "name": primary_name(row["names"])}


def place(row):
    if row["subtype"] != "locality":
        return None
    return {
        "kind": row["class"] or "village",
        "name": primary_name(row["names"]),
        "population": row["population"] or 0,
    }


def building(_row):
    return {}


LAYERS = {
    "roads": ("transportation", "segment", ["class", "names"], road),
    "water": ("base", "water", ["subtype", "names"], water),
    "places": ("divisions", "division", ["subtype", "class", "names", "population"], place),
    "buildings": ("buildings", "building", [], building),
}


def fetch(layer, folder):
    theme, kind, columns, convert = LAYERS[layer]
    s3 = fs.S3FileSystem(
        anonymous=True,
        region="us-west-2",
        proxy_options=os.environ.get("HTTPS_PROXY"),
        tls_ca_file_path=os.environ.get("SSL_CERT_FILE"),
    )
    path = f"{BUCKET}/release/{RELEASE}/theme={theme}/type={kind}"
    dataset = ds.dataset(path, filesystem=s3, format="parquet")
    inside = (
        (pc.field("bbox", "xmin") < EAST)
        & (pc.field("bbox", "xmax") > WEST)
        & (pc.field("bbox", "ymin") < NORTH)
        & (pc.field("bbox", "ymax") > SOUTH)
    )

    count = 0
    with open(folder / f"{layer}.jsonl", "w", encoding="utf-8") as output:
        for batch in dataset.to_batches(columns=["geometry", *columns], filter=inside):
            for row in batch.to_pylist():
                properties = convert(row)
                if properties is None:
                    continue
                feature = {
                    "type": "Feature",
                    "properties": {key: value for key, value in properties.items() if value},
                    "geometry": mapping(from_wkb(row["geometry"])),
                }
                output.write(json.dumps(feature, ensure_ascii=False) + "\n")
                count += 1
    print(f"{layer}: {count}", flush=True)


if __name__ == "__main__":
    target = Path(sys.argv[1])
    target.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(len(LAYERS)) as pool:
        for result in [pool.submit(fetch, layer, target) for layer in LAYERS]:
            result.result()
