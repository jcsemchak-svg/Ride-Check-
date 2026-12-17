"""Fetch Sun Valley trail lines from OpenStreetMap (Overpass) into trails-osm.json.
Run by .github/workflows/update-trails.yml; the map loads the JSON directly."""
import json, re, sys, time, urllib.parse, urllib.request

html = open("index.html", encoding="utf-8").read()
query = re.search(r"const OVERPASS = `(.*?)`;", html, re.S).group(1)
bbox = re.search(r"const BBOX = '([^']+)'", html).group(1)
query = query.replace("${BBOX}", bbox)

servers = ["https://overpass-api.de/api/interpreter",
           "https://overpass.private.coffee/api/interpreter",
           "https://maps.mail.ru/osm/tools/overpass/api/interpreter"]
def overpass(query):
    for attempt in range(3):
        for url in servers:
            try:
                req = urllib.request.Request(url, data=urllib.parse.urlencode({"data": query}).encode(),
                                             headers={"User-Agent": "ride-check-trail-map/1.0"})
                with urllib.request.urlopen(req, timeout=120) as r:
                    return json.load(r)
            except Exception as e:
                print(url, e, file=sys.stderr)
        time.sleep(30)
    return None

data = None
for attempt in range(3):
    for url in servers:
        try:
            req = urllib.request.Request(url, data=urllib.parse.urlencode({"data": query}).encode(),
                                         headers={"User-Agent": "ride-check-trail-map/1.0"})
            with urllib.request.urlopen(req, timeout=120) as r:
                data = json.load(r)
            break
        except Exception as e:
            print(url, e, file=sys.stderr)
    if data: break
    time.sleep(30)
if not data:
    sys.exit("all Overpass servers failed")

ways = [{"tags": {**w.get("tags", {}), "_id": w["id"]},
         "geom": [[round(p["lat"], 5), round(p["lon"], 5)] for p in w["geometry"]]}
        for w in data["elements"] if w.get("geometry")]
if len(ways) < 50:
    sys.exit(f"only {len(ways)} ways returned; not overwriting")
# Trailheads and parking, for driving directions
pq = f"""[out:json][timeout:60];(
  node["highway"="trailhead"]({bbox}); way["highway"="trailhead"]({bbox});
  node["amenity"="parking"]({bbox}); way["amenity"="parking"]({bbox});
);out center tags;"""
pdata = overpass(pq) or {"elements": []}
parking = []
for e in pdata["elements"]:
    lat = e.get("lat", e.get("center", {}).get("lat")); lon = e.get("lon", e.get("center", {}).get("lon"))
    if lat is None: continue
    t = e.get("tags", {})
    if t.get("access") in ("private", "no", "customers"): continue
    parking.append({"n": t.get("name", ""), "k": "th" if t.get("highway") == "trailhead" else "p",
                    "lat": round(lat, 5), "lon": round(lon, 5)})
print(len(parking), "trailheads/parking")
with open("trails-osm.json", "w") as f:
    json.dump({"updated": data.get("osm3s", {}).get("timestamp_osm_base"), "ways": ways, "parking": parking}, f, separators=(",", ":"))
print(len(ways), "ways written")
