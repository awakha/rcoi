"""Оставляет на карте только республику и узкую полосу вокруг неё, чтобы файл был небольшим.

Граница берётся из region.geojson. Запуск: python clip.py <папка с данными>
"""

import json
import sys
from pathlib import Path

from shapely import prepare
from shapely.geometry import mapping, shape

# Полоса вокруг границы в градусах, около 6 км
MARGIN = 0.06
BUILDINGS_MARGIN = 0.004

# Административные единицы дублируют сёла и города, на карте нужны только сами места
ADMINISTRATIVE = ("поселение", "район", "округ")


def clip(source, target, area, is_point_layer):
    prepare(area)
    with open(source, encoding="utf-8") as lines, open(target, "w", encoding="utf-8") as output:
        for line in lines:
            feature = json.loads(line)
            if feature["properties"].get("name", "").endswith(ADMINISTRATIVE):
                continue
            geometry = shape(feature["geometry"])
            if not area.intersects(geometry):
                continue
            if not is_point_layer and not area.contains(geometry):
                geometry = geometry.intersection(area)
                feature["geometry"] = mapping(geometry)
            output.write(json.dumps(feature, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    region_file = Path(__file__).with_name("region.geojson")
    region = shape(json.loads(region_file.read_text(encoding="utf-8"))["geometry"])
    for layer in ("roads", "water", "places", "buildings"):
        margin = BUILDINGS_MARGIN if layer == "buildings" else MARGIN
        clip(
            folder / f"{layer}.jsonl",
            folder / f"{layer}.clipped.jsonl",
            region.buffer(margin),
            layer in ("places", "buildings"),
        )
