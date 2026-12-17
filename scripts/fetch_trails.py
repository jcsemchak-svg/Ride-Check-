"""Fetch trail lines, trailheads and parking from OpenStreetMap (Overpass) for every area in regions.js.
Writes trails-<area id>.json. Run by .github/workflows/update-trails.yml; the map loads these files directly."""
import json, re, sys, time, urllib.parse, urllib.request

src = open("regions.js", encoding="utf-8").read()
regions = json.loads(re.search(r"^window\.REGIONS\s*=\s*(\[.*\]);?\s*$", src, re.M | re.S).group(1))
html = open("index.html", encoding="utf-8").read()
trail_query = re.search(r"const OVERPASS_Q = `(.*?)`;", html, re.S).group(1)

servers = ["https://overpass-api.de/api/interpreter",
           "https://overpass.private.coffee/api/interpreter",
           "https://maps.mail.ru/osm/tools/overpass/api/interpreter"]

def overpass(query):
    for attempt in range(3):
        for url in servers:
            try:
                req = urllib.request.Request(url, data=urllib.parse.urlencode({"data": query}).encode(),
                                             headers={"User-Agent": "ride-check-trail-map/1.0"})
                with urllib.request.urlopen(req, timeout=180) as r:
                    return json.load(r)
            except Exception as e:
                print(url, e, file=sys.stderr)
        time.sleep(30)
    return None

failed = []
for reg in regions:
    bbox = reg["bbox"]
    data = overpass(trail_query.replace("${BBOX}", bbox))
    if not data:
        failed.append(reg["id"]); continue
    ways = [{"tags": {**w.get("tags", {}), "_id": w["id"]},
             "geom": [[round(p["lat"], 5), round(p["lon"], 5)] for p in w["geometry"]]}
            for w in data["elements"] if w.get("geometry")]
    if len(ways) < 20:
        print(reg["id"], f"only {len(ways)} ways; not overwriting", file=sys.stderr); failed.append(reg["id"]); continue
    pq = f"""[out:json][timeout:90];(
      node["highway"="trailhead"]({bbox}); way["highway"="trailhead"]({bbox});
      node["amenity"="parking"]({bbox}); way["amenity"="parking"]({bbox});
    );out center tags;"""
    parking = []
    for e in (overpass(pq) or {"elements": []})["elements"]:
        lat = e.get("lat", e.get("center", {}).get("lat")); lon = e.get("lon", e.get("center", {}).get("lon"))
        t = e.get("tags", {})
        if lat is None or t.get("access") in ("private", "no", "customers"): continue
        parking.append({"n": t.get("name", ""), "k": "th" if t.get("highway") == "trailhead" else "p",
                        "lat": round(lat, 5), "lon": round(lon, 5)})
    with open(f"trails-{reg['id']}.json", "w") as f:
        json.dump({"updated": data.get("osm3s", {}).get("timestamp_osm_base"), "ways": ways, "parking": parking}, f, separators=(",", ":"))
    print(reg["id"], len(ways), "ways,", len(parking), "trailheads/parking")
    time.sleep(10)

if failed:
    sys.exit("failed: " + ", ".join(failed))
