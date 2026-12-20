"""Builds the five Marine warship deck specs (specs/warship-1..5.json). Run: python scripts/specs/build_warship.py
Grid: 1 square = 5 ft, ship runs west (stern) to east (bow). Rooms are polygons; every door endpoint is inserted into every region edge it lies on,
so mapgen finds a matching edge on both sides. Layout and contents follow Sessions/Session Prep - 20-12-26.md (decks, roster, vault)."""
import json
from pathlib import Path

COLS, ROWS, PX = 66, 26, 70
HULL = [[8, 5], [50, 5], [56, 7], [60, 10], [62, 13], [60, 16], [56, 19], [50, 21], [8, 21], [4, 19], [4, 7]]
BOW = [[50, 5], [56, 7], [60, 10], [62, 13], [60, 16], [56, 19], [50, 21]]
STERN = [[8, 5], [8, 21], [4, 19], [4, 7]]


def rect(x, y, w, h):
    return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]


def on_edge(p, a, b, eps=1e-6):
    cross = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
    if abs(cross) > eps:
        return False
    dot = (p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])
    return eps < dot < (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 - eps


def split(poly, pts):
    out = []
    for i, a in enumerate(poly):
        b = poly[(i + 1) % len(poly)]
        out.append(list(a))
        ins = sorted((p for p in pts if on_edge(p, a, b)), key=lambda p: (p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2)
        out += [list(p) for p in ins if list(p) not in out]
    return out


def D(a, b, **kw):
    return {"a": list(a), "b": list(b), **kw}


def lantern(x, y, **kw):
    return {"x": x, "y": y, "dim": kw.get("dim", 20), "bright": kw.get("bright", 8), "flicker": True, "color": kw.get("color", "#ffb060")}


def label(x, y, text, size=26):
    return {"kind": "label", "x": x, "y": y, "text": text, "size": int(size * 1.7)}


def stairs(x, y, w, h, d="x"):
    return {"kind": "stairs", "x": x, "y": y, "w": w, "h": h, "dir": d}


def ghost(x, y, w, h):
    return {"kind": "ghost", "pts": rect(x, y, w, h)}


def build(name, entrance, regions, doors, props=(), decals=(), lights=(), walls=()):
    pts = [p for d in doors for p in (d["a"], d["b"])]
    regs = [{**r, "pts": split(r["pts"], pts)} if "pts" in r else r for r in regions]
    spec = {"name": name, "cols": COLS, "rows": ROWS, "px": PX, "entrance": entrance, "regions": regs, "doors": list(doors),
            "walls": list(walls), "props": list(props), "decals": list(decals), "lights": list(lights)}
    return spec


def room(pts, floor="wood", wall=True):
    return {"shape": "poly", "floor": floor, "wall": wall, "pts": pts}


specs = {}

# ---- 1 Main deck (open air) -------------------------------------------------------------------------------------------------------------
cannons = [{"kind": "rect", "x": x, "y": y, "w": 1.4, "h": .7} for x in (14, 22, 40, 46) for y in (5.3, 20.0)]
cannons += [{"kind": "rect", "x": 55, "y": 12.2, "w": 1.4, "h": .7}, {"kind": "rect", "x": 55, "y": 13.8, "w": 1.4, "h": .7}]
specs[1] = build(
    "Marine Warship - 1 Main Deck", [1, 1],
    [{"shape": "rect", "x": 0, "y": 0, "w": COLS, "h": ROWS, "floor": "water", "wall": False},
     room(HULL, wall=False),
     room(rect(2, 10, 2, 6), wall=True)],
    [D((4, 10), (4, 16), kind="open")],
    props=[{"kind": "pillar", "x": 18, "y": 13, "r": .9}, {"kind": "pillar", "x": 32, "y": 13, "r": 1.0}, {"kind": "pillar", "x": 44, "y": 13, "r": .9},
           {"kind": "circle", "x": 9, "y": 13, "r": .6}, {"kind": "rect", "x": 10.4, "y": 12.4, "w": .8, "h": 1.2},
           {"kind": "bars", "x": 26, "y": 14, "w": 4, "h": 4}, {"kind": "pillar", "x": 31.4, "y": 16.4, "r": .5}, {"kind": "pillar", "x": 24.6, "y": 16.4, "r": .5},
           {"kind": "rect", "x": 36, "y": 6, "w": 3, "h": 1.4}, {"kind": "rect", "x": 36, "y": 18.6, "w": 3, "h": 1.4},
           {"kind": "barrel", "x": 12, "y": 7, "r": .45}, {"kind": "barrel", "x": 12, "y": 19, "r": .45}, {"kind": "barrel", "x": 40.5, "y": 8, "r": .45},
           {"kind": "crate", "x": 40, "y": 17, "w": 1, "h": 1}, {"kind": "crate", "x": 41.2, "y": 17, "w": 1, "h": 1}, {"kind": "brazier", "x": 3, "y": 13, "r": .35}] + cannons,
    decals=[ghost(30, 11, 4, 4), label(32, 9.4, "Crow's nest (above)", 22), label(11, 8.6, "QUARTERDECK", 24), label(55, 9.4, "FORECASTLE", 24),
            label(28, 12.4, "CARGO HATCH + WINCH", 22), stairs(40, 12, 2, 2), label(41, 11.3, "Stairs down", 20),
            label(3, 8.8, "Stern gallery", 18), label(3, 17.2, "(signal lantern)", 16), label(9, 11.2, "Helm", 20), label(37.5, 4.2, "boat", 18), label(37.5, 21.8, "boat", 18)],
    lights=[lantern(12, 8), lantern(12, 18), lantern(26, 8), lantern(26, 18), lantern(38, 13), lantern(50, 9), lantern(50, 17), lantern(3, 13, dim=14, bright=6)])

# ---- 2 Officers' level ----------------------------------------------------------------------------------------------------------------
specs[2] = build(
    "Marine Warship - 2 Officers' Level", [28, 13],
    [room(rect(8, 12, 42, 2)),                                      # corridor
     room(STERN), room(rect(8, 5, 13, 7)), room(rect(21, 5, 8, 7)), room(rect(29, 5, 9, 7)), room(rect(38, 5, 12, 7)),
     room(rect(8, 14, 14, 7), floor="stone"), room(rect(22, 14, 4, 7)), room(rect(26, 14, 4, 4)), room(rect(30, 14, 8, 7)), room(rect(38, 14, 6, 7)),
     room(rect(44, 14, 6, 7)), room(BOW)],
    [D((8, 12), (8, 14)), D((12, 12), (14, 12)), D((24, 12), (26, 12)), D((32, 12), (34, 12)), D((42, 12), (44, 12)),
     D((8, 7), (8, 9)), D((21, 7), (21, 9)), D((29, 7), (29, 9)),
     D((10, 14), (12, 14)), D((23, 14), (25, 14)), D((26, 14), (30, 14), kind="open"), D((32, 14), (34, 14)), D((40, 14), (42, 14)), D((46, 14), (48, 14)),
     D((50, 12), (50, 14))],
    props=[{"kind": "rect", "x": 10, "y": 6, "w": 3, "h": 1.6}, {"kind": "rect", "x": 16, "y": 8, "w": 1.2, "h": 2.6},                     # lieutenant's bed and desk
           {"kind": "rect", "x": 23, "y": 6.5, "w": 4, "h": 2}, {"kind": "rect", "x": 31, "y": 6.5, "w": 4.6, "h": 1.2}, {"kind": "rect", "x": 31, "y": 9.8, "w": 1.6, "h": 1},  # chart table, paymaster desk, clerk desk
           {"kind": "rect", "x": 40, "y": 7.6, "w": 7.5, "h": 1.6},
           {"kind": "bars", "x": 8, "y": 17.85, "w": 4.6, "h": .3}, {"kind": "bars", "x": 12.6, "y": 17.85, "w": 4, "h": .3}, {"kind": "bars", "x": 16.6, "y": 17.85, "w": 5.4, "h": .3},
           {"kind": "rect", "x": 24.2, "y": 19, "w": .8, "h": 1.5}, {"kind": "rect", "x": 33, "y": 19, "w": 1, "h": 1.5}, {"kind": "crate", "x": 39, "y": 18.5}, {"kind": "crate", "x": 40.2, "y": 18.5},
           {"kind": "rect", "x": 47, "y": 19, "w": .5, "h": 1.5}],
    walls=[{"pts": [[12.6, 18], [12.6, 21]], "type": "wall"}, {"pts": [[16.6, 18], [16.6, 21]], "type": "wall"}],
    decals=[label(14.5, 8.6, "Lieutenant's cabin", 22), label(25, 5.8, "Chart room", 20), label(33.5, 5.8, "Paymaster's office", 20), label(44, 5.8, "Officers' mess", 22),
            label(15, 19.4, "Brig (3 cells)", 22), label(24, 16.5, "Berths", 16), label(34, 16.5, "Berths", 20), label(41, 16.5, "Stores", 18), label(47, 16.5, "Service", 18),
            label(28, 15.5, "CARGO WELL", 18), label(28, 12.1, "Corridor", 18), stairs(40, 12, 2, 2), label(41, 11.3, "Stairs up/down", 18), label(47.2, 20.8, "ladder", 16), label(6, 13, "Stern", 18)],
    lights=[lantern(14, 13), lantern(26, 13), lantern(36, 13), lantern(46, 13), lantern(14, 8), lantern(33, 8), lantern(44, 8), lantern(14, 19, dim=12, bright=5)])

# ---- 3 Gun deck -----------------------------------------------------------------------------------------------------------------------
hall = [[17, 5], [50, 5], [50, 21], [17, 21], [17, 14], [8, 14], [8, 12], [17, 12]]
guns = [{"kind": "rect", "x": x, "y": y, "w": 1.5, "h": .8} for x in range(19, 48, 4) for y in (5.2, 20.0)]
hammocks = [{"kind": "rect", "x": x, "y": y, "w": 2, "h": .7} for x in range(20, 47, 3) for y in (7.6, 9.4, 15.6, 17.4) if not (26 <= x <= 29 and y > 13)]
specs[3] = build(
    "Marine Warship - 3 Gun Deck", [30, 12],
    [room(hall), room(rect(8, 5, 9, 7), floor="stone"), room(rect(8, 14, 9, 7)), room(STERN), room(BOW)],
    [D((17, 8), (17, 10)), D((17, 16), (17, 17)), D((8, 12), (8, 14)), D((50, 12), (50, 14))],
    props=guns + hammocks + [{"kind": "brazier", "x": 9.6, "y": 6.6, "r": .6}, {"kind": "rect", "x": 11, "y": 8.4, "w": 4, "h": 1.2}, {"kind": "barrel", "x": 15.5, "y": 6, "r": .4},
                             {"kind": "crate", "x": 9, "y": 19.5}, {"kind": "crate", "x": 10.2, "y": 19.5}, {"kind": "crate", "x": 14, "y": 15}, {"kind": "crate", "x": 15.2, "y": 15},
                             {"kind": "circle", "x": 6, "y": 13, "r": .7}],
    decals=[ghost(26, 14, 4, 4), label(28, 16, "CARGO WELL", 18), label(12.5, 10.8, "Galley", 22), label(12.5, 16.2, "Armory (locked)", 18), label(6, 10, "Steering", 16),
            stairs(40, 12, 2, 2), label(41, 11.3, "Stairs up", 18), stairs(22, 12, 2, 2), label(23, 11.3, "Stairs down", 18), label(34, 12.8, "Barracks: about 40 hammocks", 22),
            label(55, 13, "Anchor locker", 20)],
    lights=[lantern(22, 8), lantern(36, 8), lantern(24, 18), lantern(40, 18), lantern(12, 8, dim=14, bright=6), lantern(46, 13, dim=14, bright=6)])

# ---- 4 Lower hold ---------------------------------------------------------------------------------------------------------------------
hold_props = [{"kind": "crate", "x": 15 + i * 1.2, "y": 6 + j * 1.2} for i in range(4) for j in range(3)]
hold_props += [{"kind": "barrel", "x": 16 + i * 1.1, "y": 18.6 - j * 1.1, "r": .45} for i in range(5) for j in range(2)]
hold_props += [{"kind": "crate", "x": 31 + i * 1.2, "y": 6 + j * 1.2} for i in range(3) for j in range(2)] + [{"kind": "barrel", "x": 33 + i * 1.1, "y": 19 - j * 1.1, "r": .45} for i in range(3) for j in range(2)]
powder = [{"kind": "barrel", "x": 39.5 + (i % 10) * 1.0, "y": 6.2 + (i // 10) * 1.1, "r": .4} for i in range(20)]
supplies = [{"kind": "crate", "x": 39 + i * 1.3, "y": 15 + j * 1.3} for i in range(8) for j in range(3)]
specs[4] = build(
    "Marine Warship - 4 Lower Hold", [20, 13],
    [room(rect(8, 12, 6, 2), floor="stone"), room(rect(14, 5, 24, 16), floor="dirt"), room(rect(38, 5, 12, 7)), room(rect(38, 12, 12, 2)), room(rect(38, 14, 12, 7)), room(BOW)],
    [D((14, 12), (14, 14), kind="open"), D((38, 12), (38, 14), kind="open"), D((43, 12), (45, 12)), D((43, 14), (45, 14)), D((50, 12), (50, 14))],
    props=hold_props + powder + supplies,
    decals=[ghost(26, 11, 4, 4), label(28, 13, "CARGO WELL", 18), stairs(22, 12, 2, 2), label(23, 11.3, "Stairs up", 18), stairs(8, 12, 2, 2), label(9, 11.3, "Down to vault", 18),
            label(26, 7.6, "HOLD: supplies, casks", 24), label(44, 9, "POWDER MAGAZINE", 22), label(44, 17.3, "Provisions", 22), label(44, 13, "passage", 16), label(55, 13, "Forward bilge", 18),
            label(11, 11, "To vault", 18)],
    lights=[lantern(20, 13, dim=24, bright=10), lantern(44, 9, dim=10, bright=4, color="#ffd9a0")])

# ---- 5 Vault level --------------------------------------------------------------------------------------------------------------------
chests = [{"kind": "crate", "x": 33 + i, "y": 9 + j} for i in range(10) for j in range(3)] + [{"kind": "crate", "x": 33 + i, "y": 15 + j} for i in range(10) for j in range(2)]
specs[5] = build(
    "Marine Warship - 5 Vault Level", [12, 13],
    [room(rect(8, 12, 12, 2), floor="stone"), room(rect(20, 8, 12, 10), floor="metal"), room(rect(20, 18, 12, 3)), room(rect(32, 8, 14, 10), floor="metal"), room(rect(32, 18, 14, 3), floor="dirt")],
    [D((20, 12), (20, 14)), D((24, 18), (26, 18)), D((32, 12), (32, 14), seaprism=True), D((32, 19), (32, 20)), D((38, 18), (40, 18), secret=True)],
    props=chests + [{"kind": "crate", "x": 22, "y": 9}, {"kind": "crate", "x": 23.2, "y": 9}, {"kind": "rect", "x": 21.4, "y": 19.2, "w": .5, "h": 1.5}, {"kind": "rect", "x": 27, "y": 19.2, "w": 3, "h": 1}],
    decals=[ghost(26, 14, 4, 4), label(28, 16, "CARGO WELL", 18), stairs(8, 12, 2, 2), label(9, 11.3, "Stairs up", 18), label(26, 10.5, "Loading bay", 22), label(39, 12.4, "VAULT: 50 chests", 24),
            label(32.3, 11.2, "seastone door", 16), label(26, 19.6, "Guard room", 18), label(21.7, 21.8, "ladder", 14), label(39, 19.6, "Bilge crawlspace", 18), label(14, 11.2, "Corridor", 16)],
    lights=[lantern(26, 12), lantern(26, 19.6, dim=14, bright=6), lantern(39, 13, dim=20, bright=8, color="#ffd9a0")])

out = Path(__file__).parent
for n, s in specs.items():
    (out / f"warship-{n}.json").write_text(json.dumps(s))
    print(f"warship-{n}.json: {len(s['regions'])} regions, {len(s['doors'])} doors, {len(s['props'])} props")
