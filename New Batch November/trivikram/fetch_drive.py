import urllib.request, ssl, re, os, json

ctx = ssl._create_unverified_context()
BASE = r"C:\Users\Jay\Desktop\sahilwebworks\New Batch November\trivikram"
OUT = os.path.join(BASE, "assets", "images")
os.makedirs(OUT, exist_ok=True)

IDS = [
    "1HZsBPGnGAE3uFQMibrNY5dbwErOSJKpG",
    "1okNR_G6qG_wWajiLAyzSOUCJKHvZnq5d",
    "1KHDGcdbP5oq2O4PdT9xk6N8xYAvMyObp",
    "1vaSEGrwKsIOG4GfhFnyLXg_Mhy67r8g4",
    "1pALwg8Y6xvk1Vw3gqYRfjwY-9ifxHs1F",
    "1hW3WIUjROfeTXXk64e-yolRMWUELGM8W",
    "1YbLMpjKRHqSelQ1SMtdgj5YiSIZKhe4J",
    "gpjHrlsFK6XSbUvanrlhK_lregjxI7F",
]

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "Chrome/120.0 Safari/537.36")

def fetch(url, timeout=25):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=timeout) as r:
            data = r.read()
            return data, r.geturl()
    except Exception as e:
        return None, str(e)

def is_jpeg(d):
    return d is not None and len(d) > 3 and d[:2] == b"\xff\xd8"

def is_png(d):
    return d is not None and len(d) > 8 and d[:8] == b"\x89PNG\r\n\x1a\n"

def html_links(data):
    text = data.decode("utf-8", "ignore")
    found = []
    for m in re.finditer(r"https?://[^\"'\\\s<>]+", text):
        u = m.group(0)
        if "googleusercontent" in u or "drive.google.com" in u or "drive.usercontent" in u:
            if u not in found:
                found.append(u)
    return found

def try_id(fid):
    cands = [
        "https://drive.google.com/thumbnail?id=%s&sz=w2000" % fid,
        "https://drive.google.com/uc?export=view&id=%s" % fid,
        "https://drive.google.com/file/d/%s/view" % fid,
        "https://drive.google.com/open?id=%s" % fid,
        "https://drive.userinfo.google.com/uc?export=view&confirm=t&t=%s" % fid,
        "https://drive.usercontent.google.com/download?id=%s&export=view" % fid,
    ]
    tried = []
    for url in cands:
        data, info = fetch(url)
        if data is None:
            tried.append({"url": url, "err": str(info)})
            continue
        if is_jpeg(data):
            path = os.path.join(OUT, fid + ".jpg")
            with open(path, "wb") as f:
                f.write(data)
            return {"id": fid, "ok": True, "path": path, "via": url}
        if is_png(data):
            path = os.path.join(OUT, fid + ".png")
            with open(path, "wb") as f:
                f.write(data)
            return {"id": fid, "ok": True, "path": path, "via": url}
        # HTML page: try to extract image URLs
        links = html_links(data)
        for u in links:
            d2, _ = fetch(u)
            if d2 is not None and (is_jpeg(d2) or is_png(d2)):
                path = os.path.join(OUT, fid + (".jpg" if is_jpeg(d2) else ".png"))
                with open(path, "wb") as f:
                    f.write(d2)
                return {"id": fid, "ok": True, "path": path, "via": u}
        tried.append({"url": url, "html": True, "links": links[:5]})
    return {"id": fid, "ok": False, "tried": tried}

results = []
for fid in IDS:
    r = try_id(fid)
    results.append(r)
    print(json.dumps(r)[:500])

with open(os.path.join(BASE, "drive_dl_results.json"), "w") as f:
    json.dump(results, f, indent=2)
