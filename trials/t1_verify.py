# t1_verify：用 Pillow 打开导出的 PNG，并解开 ZIP 逐张核对 1080x1440
import json, zipfile, io, sys, pathlib, os
from PIL import Image
out = pathlib.Path(__file__).parent / "out"; res = {"files": [], "zip": []}
for f in sorted(out.glob("*.png")):
    im = Image.open(f); im.load(); res["files"].append({"name": f.name, "size": list(im.size), "mode": im.mode, "bytes": f.stat().st_size})
z = zipfile.ZipFile(out / "deck.zip"); res["zip_test"] = z.testzip()
res["source_txt"] = [n for n in z.namelist() if n.endswith(".txt")]
for n in z.namelist():
    if n.endswith(".txt"): continue
    im = Image.open(io.BytesIO(z.read(n))); im.load(); res["zip"].append({"name": n, "size": list(im.size)})
res["pass"] = all(x["size"] == [1080, 1440] for x in res["files"] + res["zip"]) and res["zip_test"] is None and len(res["zip"]) == 5
json.dump(res, open(pathlib.Path(__file__).parent / os.environ.get("OUT", "t1_verify_result.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(res, ensure_ascii=False))
