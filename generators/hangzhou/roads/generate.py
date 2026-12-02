from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from catalog import ASSETS
from geometry import World
from masonry import shore, lane, landing, crest, pickup, arch
from terrain import tea, ford, pond, dam

BUILD = {
    "bai-shore": shore,
    "qiaoxi-lane": lane,
    "canal-landing": landing,
    "tea-contours": tea,
    "jiuxi-ford": ford,
    "xixi-pond-ridge": pond,
    "binjiang-crest": crest,
    "nanshan-pickup": pickup,
    "liangzhu-dam": dam,
    "su-arch": arch,
}
if __name__ == "__main__":
    key, target = sys.argv[sys.argv.index("--") + 1 :]
    asset = ASSETS[key]
    g = World(key, asset.seed)
    BUILD[asset.slug](g)
    g.save(target)
