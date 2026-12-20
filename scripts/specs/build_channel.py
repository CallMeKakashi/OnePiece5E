"""Builds specs/channel.json: the dawn channel where Captain Grinjaw closes in (Session Prep - 20-12-26.md). Run: python scripts/specs/build_channel.py
Battle scale (1 square = 5 ft), NOT the whole mile: the warship, the party's unmarked ship hidden behind the reef, Grinjaw's ship coming from open water, the headland to the north."""
import json
from pathlib import Path

COLS, ROWS, PX = 72, 44, 70

def rect(x, y, w, h): return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
def label(x, y, text, size=26): return {"kind": "label", "x": x, "y": y, "text": text, "size": int(size * 1.7)}

HEAD = [[0, 0], [72, 0], [72, 4], [60, 6], [48, 5], [36, 7], [24, 6], [12, 8], [0, 7]]            # headland, north: blocks that side
WARSHIP = [[16, 16], [44, 16], [50, 18], [54, 21], [50, 24], [44, 26], [16, 26], [12, 24], [12, 18]]   # about 140 ft long, bow east, moving east
UNMARKED = [[6, 32], [24, 32], [28, 34.5], [24, 37], [6, 37], [4, 35.5], [4, 33.5]]             # party's ship, behind the reef, bow east
GRIN = [[44, 33], [64, 33], [67, 36], [64, 40], [44, 40], [41, 36.5]]                          # Grinjaw's ship, coming in from the south-east, bow west (teeth)
GRIN = [[x, y] for x, y in GRIN]
REEF = [[28, 26], [34, 24], [42, 28], [40, 33], [32, 35], [26, 32]]                              # rocky reef south of the warship, hides the unmarked ship from the lookouts
BOULDERS = [[[29, 28], [31, 27], [32.5, 29], [31, 31], [29.5, 31]], [[35, 27], [37.5, 26.5], [39, 28.5], [37.5, 30.5], [35, 29.5]], [[32, 31.5], [34.5, 31], [36, 32.5], [34, 34], [32, 33.5]]]

regions = [
    {"shape": "rect", "x": 0, "y": 0, "w": COLS, "h": ROWS, "floor": "water", "wall": False},
    {"shape": "poly", "pts": HEAD, "floor": "stone", "wall": False},
    {"shape": "poly", "pts": REEF, "floor": "stone", "wall": False},
    {"shape": "poly", "pts": WARSHIP, "floor": "wood", "wall": False},
    {"shape": "poly", "pts": UNMARKED, "floor": "wood", "wall": False},
    {"shape": "poly", "pts": GRIN, "floor": "wood", "wall": False},
]
props = [{"kind": "boulder", "pts": b} for b in BOULDERS] + [
    {"kind": "circle", "x": 24, "y": 21, "r": .5}, {"kind": "circle", "x": 33, "y": 21, "r": .55}, {"kind": "circle", "x": 42, "y": 21, "r": .5},   # warship masts
    {"kind": "rect", "x": 28, "y": 19, "w": 3, "h": 4},                                                                                       # cargo hatch
    {"kind": "circle", "x": 12, "y": 21, "r": .4},
    {"kind": "circle", "x": 13, "y": 34.5, "r": .4}, {"kind": "circle", "x": 20, "y": 34.5, "r": .35},                                       # unmarked ship masts
    {"kind": "circle", "x": 50, "y": 36.5, "r": .5}, {"kind": "circle", "x": 58, "y": 36.5, "r": .45},                                       # Grinjaw's masts
    {"kind": "crate", "x": 8, "y": 34}, {"kind": "barrel", "x": 22, "y": 36}, {"kind": "barrel", "x": 46, "y": 35}, {"kind": "crate", "x": 61, "y": 38},
] + [{"kind": "circle", "x": x, "y": y, "r": .3} for x in range(20, 42, 4) for y in (17, 25)]                                                     # warship broadside cannons
walls = [{"pts": b, "closed": True, "type": "block"} for b in BOULDERS]
decals = [
    label(36, 2.5, "HEADLAND (blocks that side)", 30), label(33, 29.5, "REEF", 30), label(14, 29.6, "Unmarked ship (hidden behind the reef)", 22),
    label(30, 24.4, "Marine warship (moving east)", 24), label(55, 38.6, "Grinjaw's ship (teeth on the bow)", 22), label(60, 14, "OPEN WATER", 30),
    label(36, 42.2, "Grinjaw closes in from here", 22), label(6, 13, "Mist", 24), label(66, 24, "Mist", 24),
]
lights = [{"x": 14, "y": 21, "dim": 20, "bright": 6, "color": "#ffb060", "flicker": True}, {"x": 33, "y": 17, "dim": 20, "bright": 6, "color": "#ffb060", "flicker": True},
          {"x": 50, "y": 21, "dim": 16, "bright": 5, "color": "#ffb060", "flicker": True}, {"x": 5, "y": 35.5, "dim": 8, "bright": 0, "color": "#ffb060", "flicker": True},
          {"x": 62, "y": 36.5, "dim": 20, "bright": 6, "color": "#ff9040", "flicker": True}]
spec = {"name": "Channel - Grinjaw's Ambush", "cols": COLS, "rows": ROWS, "px": PX, "sealed": True, "regions": regions, "doors": [], "walls": walls, "props": props, "decals": decals, "lights": lights}
Path(__file__).with_name("channel.json").write_text(json.dumps(spec), encoding="utf-8")
print("wrote channel.json")
