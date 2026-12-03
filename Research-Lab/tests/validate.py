"""Dependency-free validation of the frozen Research Lab evidence projection."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
d = json.loads((ROOT / "data/evidence.json").read_text(encoding="utf-8"))
assert d["schema"] == 1
assert len(d["planet"]["rows"]) == 13
for row in d["planet"]["rows"]:
    assert row["n"] == sum(row["counts"]) == 30
    assert sorted(row["code"]) == list("123456789")
    assert all(0 <= v <= row["n"] for v in row["recognition"])
assert sum(r["n"] for r in d["planet"]["rows"]) == 390
assert len(d["glip"]["rows"]) == 36
assert len({(r["heading"], r["body"]) for r in d["glip"]["rows"]}) == 36
labels, slots, bodies = [0]*3, [0]*3, [0]*3
for r in d["glip"]["rows"]:
    assert sum(r["counts"]) == r["n"] == 10
    for i, count in enumerate(r["counts"]):
        labels[i] += count
        pos = r["heading"].index(str(i+1))
        slots[pos] += count
        bodies[int(r["body"][pos])-1] += count
assert labels == d["glip"]["totals"] == [103,61,196]
assert slots == d["glip"]["slots"] == [33,114,213]
assert bodies == d["glip"]["content"] == [113,139,108]
assert len(d["fox"]["rows"]) == 6
for key, totals in [("recognition", [34,31]), ("leopard",[58,80])]:
    assert [sum(r[key][i] for r in d["fox"]["rows"]) for i in range(2)] == totals
assert [sum(r["counts"][i] for r in d["fox"]["selection"]) for i in range(2)] == [180,180]
assert len(d["agmark"]) == 5
assert sum(r["n"] for r in d["agmark"]) == 250
for r in d["agmark"]:
    assert 0 <= r["accuracy"] <= 100
    assert 0 <= r["exact"] <= r["n"] == 50
    assert abs(r["input"] + r["output"] - r["total"]) < .02
for source in d["sources"].values():
    assert d["sourceCommit"] in source["url"] and len(source["blob"]) == 40
for path in ["index.html","assets/application.js","assets/styles.css","assets/atlas.svg","assets/logo.png","modules/context-triad/model.html","licenses/LICENSING.md","README.md","DEPLOY.md"]:
    assert (ROOT / path).is_file(), path
for path in ["arb-arcgrav.txt","arb-common-prose.txt","arb-markdown.md","arb-xml.xml","arb-yaml.yaml"]:
    assert (ROOT / "modules/arcgrav/prompts" / path).stat().st_size > 0
print("Research Lab evidence denominators, aggregate consistency and required files validated.")
