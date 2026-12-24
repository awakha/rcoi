#!/usr/bin/env bash
# Собирает карту республики в один файл apps/web/public/map/republic.pmtiles.
# Нужны Python с pyarrow и shapely и программа tippecanoe. Для запуска сайта это не требуется:
# готовый файл уже лежит в репозитории.
#
# Запуск: scripts/map/build.sh [папка для скачанных данных]
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
data="${1:-$here/../../.data/map}"
output="$here/../../apps/web/public/map/republic.pmtiles"

[ -f "$data/buildings.jsonl" ] || python "$here/fetch_overture.py" "$data"
[ -f "$data/buildings.clipped.jsonl" ] || python "$here/clip.py" "$data"

# Чем мельче объект, тем ближе нужно подъехать, чтобы его увидеть
visibility='{
  "roads": ["any", ["==", "kind", "major"], ["all", ["==", "kind", "middle"], [">=", "$zoom", 9]], [">=", "$zoom", 12]],
  "water": ["any", [">=", "$zoom", 10], ["in", "kind", "river", "lake", "reservoir"]],
  "places": ["any", ["in", "kind", "city", "town"], [">=", "$zoom", 9]],
  "buildings": [">=", "$zoom", 14]
}'

mkdir -p "$(dirname "$output")"
tippecanoe --force --output="$output" \
  --minimum-zoom=6 --maximum-zoom=14 \
  --read-parallel --drop-smallest-as-needed --coalesce --reorder \
  --simplification=4 --no-tile-stats \
  --feature-filter="$visibility" \
  --attribution='© OpenStreetMap, Overture Maps' --name='Чеченская Республика' \
  --named-layer="region:$here/region.geojson" \
  --named-layer="roads:$data/roads.clipped.jsonl" \
  --named-layer="water:$data/water.clipped.jsonl" \
  --named-layer="places:$data/places.clipped.jsonl" \
  --named-layer="buildings:$data/buildings.clipped.jsonl"
