// Areas the app covers. Keep this valid JSON after "window.REGIONS =" (the trail data job parses it).
// To add an area: give it an id, name, bbox (south,west,north,east), map center/zoom, time zone, and weather zones.
// exclude: regex of trail names to hide (e.g. National Park / Wilderness trails where bikes aren't allowed).
// Zone soil/exposure values are estimates. soil: DG | GRAVEL_LOAM | SHALE_LOAM | CLAY | SLICKROCK | SAND; exp: south 1.2, E/W 1.0, north 0.7, x0.7 if forested.
window.REGIONS = [
  {"id":"sun-valley","name":"Sun Valley","sub":"Sun Valley, Idaho","bbox":"43.42,-114.75,43.95,-114.20","center":[43.62,-114.42],"zoom":10,"tz":"America/Boise",
   "zones":[
    {"id":"galena","name":"Galena Lodge","lat":43.8727,"lon":-114.6556,"elevFt":7300,"soil":"DG","exp":0.85,"aspect":"Mixed, partly forested"},
    {"id":"harriman","name":"Harriman / north valley","lat":43.8,"lon":-114.52,"elevFt":6600,"soil":"DG","exp":1.0,"aspect":"Mixed, open"},
    {"id":"baldy","name":"Bald Mountain","lat":43.665,"lon":-114.403,"elevFt":7400,"soil":"GRAVEL_LOAM","exp":0.49,"aspect":"North, forested"},
    {"id":"adams","name":"Adams Gulch","lat":43.717,"lon":-114.39,"elevFt":6100,"soil":"GRAVEL_LOAM","exp":1.2,"aspect":"South (Sunnyside), open"},
    {"id":"fox","name":"Fox Creek / Oregon Gulch","lat":43.74,"lon":-114.41,"elevFt":6200,"soil":"GRAVEL_LOAM","exp":0.7,"aspect":"East and west, forested"},
    {"id":"corral","name":"Corral Creek / Trail Creek","lat":43.7,"lon":-114.32,"elevFt":6200,"soil":"SHALE_LOAM","exp":1.0,"aspect":"East and west, open sage"},
    {"id":"dollar","name":"Dollar / Elkhorn","lat":43.685,"lon":-114.345,"elevFt":6100,"soil":"SHALE_LOAM","exp":1.1,"aspect":"Mostly open (estimate)"},
    {"id":"greenhorn","name":"Greenhorn Gulch","lat":43.625,"lon":-114.45,"elevFt":6000,"soil":"GRAVEL_LOAM","exp":0.85,"aspect":"Mixed (estimate)"},
    {"id":"croy","name":"Croy Canyon (Hailey)","lat":43.53,"lon":-114.37,"elevFt":5600,"soil":"SHALE_LOAM","exp":1.2,"aspect":"South, open sage"},
    {"id":"carbonate","name":"Carbonate Mtn (Hailey)","lat":43.525,"lon":-114.33,"elevFt":5800,"soil":"SHALE_LOAM","exp":0.9,"aspect":"Mixed (estimate)"},
    {"id":"quigley","name":"Quigley (Hailey)","lat":43.52,"lon":-114.285,"elevFt":5600,"soil":"CLAY","exp":1.2,"aspect":"South, valley bench"}
   ]},
  {"id":"teton","name":"Targhee / Teton Valley","sub":"Grand Targhee & Teton Valley","bbox":"43.50,-111.35,43.90,-110.91","center":[43.70,-111.08],"zoom":10,"tz":"America/Denver",
   "exclude":"Teton Crest|Granite Canyon|Fox Creek Pass|Pass Lake|Moose Lake|Death Canyon|Indian Meadows|Leigh|Dead Horse Pass|Buck M|Andy Stone|Wheatfield|Tin Cup|Alaska Basin|Hurricane Pass|Devil.s Staircase|Open Canyon|Rendezvous Mountain|Mount Hunt",
   "zones":[
    {"id":"targhee","name":"Grand Targhee Resort","lat":43.7895,"lon":-110.9575,"elevFt":8000,"soil":"GRAVEL_LOAM","exp":0.85,"aspect":"Mixed, partly forested (estimate)"},
    {"id":"teton-canyon","name":"Teton Canyon / Rick's Basin","lat":43.765,"lon":-110.985,"elevFt":7400,"soil":"GRAVEL_LOAM","exp":0.7,"aspect":"Mixed, forested (estimate)"},
    {"id":"horseshoe","name":"Horseshoe Canyon (Driggs)","lat":43.735,"lon":-111.19,"elevFt":6600,"soil":"CLAY","exp":1.0,"aspect":"Mixed, aspen and sage; loess soil (estimate)"},
    {"id":"mahogany","name":"Mahogany / Aspen Trail","lat":43.69,"lon":-111.2,"elevFt":6800,"soil":"CLAY","exp":0.85,"aspect":"Mixed, partly forested; loess (estimate)"},
    {"id":"driggs","name":"Driggs valley","lat":43.723,"lon":-111.11,"elevFt":6100,"soil":"CLAY","exp":1.0,"aspect":"Open valley floor (estimate)"},
    {"id":"red-creek","name":"Red Creek / Big Holes (Victor)","lat":43.605,"lon":-111.18,"elevFt":6600,"soil":"GRAVEL_LOAM","exp":0.85,"aspect":"Mixed (estimate)"},
    {"id":"victor","name":"Victor / Mike Harris / Pole Canyon","lat":43.575,"lon":-111.075,"elevFt":6600,"soil":"GRAVEL_LOAM","exp":0.85,"aspect":"Mixed, partly forested (estimate)"}
   ]},
  {"id":"moab","name":"Moab","sub":"Moab, Utah","bbox":"38.40,-109.90,38.85,-109.25","center":[38.62,-109.60],"zoom":10,"tz":"America/Denver",
   "exclude":"Delicate Arch|Devils Garden|Park Avenue|Fiery Furnace|Double O Arch|Landscape Arch|Tower Arch|Broken Arch|Sand Dune Arch|Windows|Double Arch|Balanced Rock|Courthouse Wash|Primitive Loop|Navajo Arch|Partition Arch|Private Arch|Skyline Arch|Pine Tree Arch|Tunnel Arch|Dark Angel|Mesa Arch|Grand View|Upheaval|Syncline|Crater View|Neck Spring|Whale Rock|Aztec Butte|Murphy|Gooseberry|Lathrop|Alcove Spring|Wilhite|Overlook Trail|Corona Arch|Bowtie|Grandstaff",
   "zones":[
    {"id":"slickrock","name":"Slickrock / Sand Flats","lat":38.582,"lon":-109.518,"elevFt":4600,"soil":"SLICKROCK","exp":1.3,"aspect":"Open sandstone, full sun (estimate)"},
    {"id":"porcupine","name":"Porcupine Rim (lower)","lat":38.62,"lon":-109.45,"elevFt":6000,"soil":"SLICKROCK","exp":1.3,"aspect":"Open rim, ledgy rock (estimate)"},
    {"id":"lasal","name":"La Sals / Whole Enchilada top","lat":38.52,"lon":-109.29,"elevFt":9000,"soil":"GRAVEL_LOAM","exp":0.85,"aspect":"Mountain, aspen and conifer (estimate)"},
    {"id":"amasa","name":"Amasa Back / Captain Ahab","lat":38.53,"lon":-109.62,"elevFt":4400,"soil":"SLICKROCK","exp":1.3,"aspect":"Open slickrock (estimate)"},
    {"id":"pipedream","name":"Pipe Dream / town","lat":38.556,"lon":-109.565,"elevFt":4100,"soil":"SAND","exp":1.3,"aspect":"Open desert (estimate)"},
    {"id":"brands","name":"Moab Brands / Bar M","lat":38.7,"lon":-109.68,"elevFt":4600,"soil":"SAND","exp":1.3,"aspect":"Open desert, sand with clay patches (estimate)"},
    {"id":"klondike","name":"Klondike Bluffs","lat":38.745,"lon":-109.73,"elevFt":4700,"soil":"SLICKROCK","exp":1.3,"aspect":"Open slickrock and sand (estimate)"},
    {"id":"navajo","name":"Navajo Rocks (Hwy 313)","lat":38.66,"lon":-109.71,"elevFt":5300,"soil":"SAND","exp":1.3,"aspect":"Open slickrock and sand (estimate)"},
    {"id":"mag7","name":"Mag 7 / Gemini Bridges","lat":38.62,"lon":-109.79,"elevFt":5800,"soil":"SLICKROCK","exp":1.3,"aspect":"Open rim (estimate)"},
    {"id":"horsethief","name":"Horsethief / Raptor Route","lat":38.61,"lon":-109.84,"elevFt":5900,"soil":"SAND","exp":1.3,"aspect":"Open mesa (estimate)"},
    {"id":"deadhorse","name":"Dead Horse Point","lat":38.49,"lon":-109.74,"elevFt":5900,"soil":"SAND","exp":1.3,"aspect":"Open mesa (estimate)"}
   ]}
];
