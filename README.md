# Ride Check

Estimated mountain bike trail conditions around Sun Valley, Idaho, from local weather.

- Map: Leaflet with Esri topo tiles
- Weather and elevation: [Open-Meteo](https://open-meteo.com) (CC BY 4.0)
- Trails: OpenStreetMap contributors (ODbL)

Everything runs in the browser from `index.html`; no keys or server needed.
Researched trail details (difficulty, type, length, climbing, sources) live in `trails.js`.
Conditions are estimates from a weather model, not trail reports. The model's drying rates
and thresholds are unverified guesses.
