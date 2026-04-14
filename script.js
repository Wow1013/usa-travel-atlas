const STORAGE_KEY = "usa-travel-tracker-v3";
const MAP_WIDTH = 975;
const MAP_HEIGHT = 610;
const atlasProjection = d3.geoAlbersUsa()
  .scale(1300)
  .translate([487.5, 305]);

const stateFipsToCode = {
  "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA", "08": "CO", "09": "CT", "10": "DE",
  "12": "FL", "13": "GA", "15": "HI", "16": "ID", "17": "IL", "18": "IN", "19": "IA", "20": "KS",
  "21": "KY", "22": "LA", "23": "ME", "24": "MD", "25": "MA", "26": "MI", "27": "MN", "28": "MS",
  "29": "MO", "30": "MT", "31": "NE", "32": "NV", "33": "NH", "34": "NJ", "35": "NM", "36": "NY",
  "37": "NC", "38": "ND", "39": "OH", "40": "OK", "41": "OR", "42": "PA", "44": "RI", "45": "SC",
  "46": "SD", "47": "TN", "48": "TX", "49": "UT", "50": "VT", "51": "VA", "53": "WA", "54": "WV",
  "55": "WI", "56": "WY"
};

const stateLabelOffsets = {
  FL: [16, 12], LA: [0, 8], MI: [8, -10], MD: [16, 5], DE: [10, 10], NJ: [14, 8], CT: [12, 0],
  RI: [10, 0], MA: [18, 0], VT: [0, -6], NH: [10, -6], ME: [14, 0], HI: [0, 8], AK: [0, 14]
};

const stateData = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"],
  ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["FL", "Florida"], ["GA", "Georgia"],
  ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"],
  ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"], ["MD", "Maryland"],
  ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"], ["MO", "Missouri"],
  ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"],
  ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"],
  ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"],
  ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"],
  ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"]
];

const parkCoordinates = {
  acadia: [-68.2733, 44.3386],
  "american-samoa": [-170.6840, -14.2583],
  arches: [-109.5925, 38.7331],
  badlands: [-102.3397, 43.8554],
  "big-bend": [-103.2502, 29.1275],
  biscayne: [-80.2083, 25.4824],
  "black-canyon": [-107.7416, 38.5754],
  "bryce-canyon": [-112.1677, 37.5930],
  canyonlands: [-109.8804, 38.2136],
  "capitol-reef": [-111.2615, 38.3670],
  "carlsbad-caverns": [-104.5544, 32.1479],
  "channel-islands": [-119.7719, 34.0069],
  congaree: [-80.7821, 33.7910],
  "crater-lake": [-122.1685, 42.9446],
  "cuyahoga-valley": [-81.5678, 41.2808],
  "death-valley": [-117.0794, 36.5054],
  denali: [-150.1082, 63.1148],
  "dry-tortugas": [-82.8718, 24.6285],
  everglades: [-80.9337, 25.2866],
  "gates-of-the-arctic": [-153.2918, 67.7800],
  "gateway-arch": [-90.1868, 38.6247],
  glacier: [-113.7183, 48.7596],
  "glacier-bay": [-137.0000, 58.6658],
  "grand-canyon": [-112.1401, 36.0544],
  "grand-teton": [-110.6818, 43.7904],
  "great-basin": [-114.2578, 38.9833],
  "great-sand-dunes": [-105.5943, 37.7916],
  "great-smoky-mountains": [-83.4895, 35.6118],
  "guadalupe-mountains": [-104.8858, 31.9230],
  haleakala: [-156.2381, 20.7204],
  "hawaii-volcanoes": [-155.2551, 19.4194],
  "hot-springs": [-93.0424, 34.5210],
  "indiana-dunes": [-87.0524, 41.6533],
  "isle-royale": [-88.5450, 47.9959],
  "joshua-tree": [-115.9010, 33.8734],
  katmai: [-155.1451, 58.6111],
  "kenai-fjords": [-149.8165, 59.9838],
  "kings-canyon": [-118.5551, 36.8879],
  "kobuk-valley": [-159.2806, 67.5500],
  "lake-clark": [-154.7487, 60.4127],
  "lassen-volcanic": [-121.5050, 40.4977],
  "mammoth-cave": [-86.1309, 37.1869],
  "mesa-verde": [-108.4618, 37.2309],
  "mount-rainier": [-121.7269, 46.8800],
  "new-river-gorge": [-81.0042, 37.8776],
  "north-cascades": [-121.2984, 48.7718],
  olympic: [-123.4980, 47.8021],
  "petrified-forest": [-109.8069, 34.9839],
  pinnacles: [-121.1825, 36.4906],
  redwood: [-124.0046, 41.2132],
  "rocky-mountain": [-105.6836, 40.3428],
  saguaro: [-111.1666, 32.2967],
  sequoia: [-118.5551, 36.4864],
  shenandoah: [-78.2928, 38.2928],
  "theodore-roosevelt": [-103.4536, 46.9790],
  "virgin-islands": [-64.7347, 18.3428],
  voyageurs: [-92.8291, 48.4839],
  "white-sands": [-106.3252, 32.7791],
  "wind-cave": [-103.4395, 43.6046],
  "wrangell-st-elias": [-142.9857, 61.7104],
  yellowstone: [-110.5885, 44.4280],
  yosemite: [-119.5383, 37.8651],
  zion: [-113.0263, 37.2982]
};

const states = stateData.map(([code, name]) => ({
  id: `state-${code.toLowerCase()}`,
  code,
  name,
  type: "state",
  meta: `${code} state`
}));

const parks = [
  ["acadia", "Acadia", "Maine"],
  ["american-samoa", "National Park of American Samoa", "American Samoa"],
  ["arches", "Arches", "Utah"],
  ["badlands", "Badlands", "South Dakota"],
  ["big-bend", "Big Bend", "Texas"],
  ["biscayne", "Biscayne", "Florida"],
  ["black-canyon", "Black Canyon of the Gunnison", "Colorado"],
  ["bryce-canyon", "Bryce Canyon", "Utah"],
  ["canyonlands", "Canyonlands", "Utah"],
  ["capitol-reef", "Capitol Reef", "Utah"],
  ["carlsbad-caverns", "Carlsbad Caverns", "New Mexico"],
  ["channel-islands", "Channel Islands", "California"],
  ["congaree", "Congaree", "South Carolina"],
  ["crater-lake", "Crater Lake", "Oregon"],
  ["cuyahoga-valley", "Cuyahoga Valley", "Ohio"],
  ["death-valley", "Death Valley", "California / Nevada"],
  ["denali", "Denali", "Alaska"],
  ["dry-tortugas", "Dry Tortugas", "Florida"],
  ["everglades", "Everglades", "Florida"],
  ["gates-of-the-arctic", "Gates of the Arctic", "Alaska"],
  ["gateway-arch", "Gateway Arch", "Missouri"],
  ["glacier", "Glacier", "Montana"],
  ["glacier-bay", "Glacier Bay", "Alaska"],
  ["grand-canyon", "Grand Canyon", "Arizona"],
  ["grand-teton", "Grand Teton", "Wyoming"],
  ["great-basin", "Great Basin", "Nevada"],
  ["great-sand-dunes", "Great Sand Dunes", "Colorado"],
  ["great-smoky-mountains", "Great Smoky Mountains", "Tennessee / North Carolina"],
  ["guadalupe-mountains", "Guadalupe Mountains", "Texas"],
  ["haleakala", "Haleakala", "Hawaii"],
  ["hawaii-volcanoes", "Hawaii Volcanoes", "Hawaii"],
  ["hot-springs", "Hot Springs", "Arkansas"],
  ["indiana-dunes", "Indiana Dunes", "Indiana"],
  ["isle-royale", "Isle Royale", "Michigan"],
  ["joshua-tree", "Joshua Tree", "California"],
  ["katmai", "Katmai", "Alaska"],
  ["kenai-fjords", "Kenai Fjords", "Alaska"],
  ["kings-canyon", "Kings Canyon", "California"],
  ["kobuk-valley", "Kobuk Valley", "Alaska"],
  ["lake-clark", "Lake Clark", "Alaska"],
  ["lassen-volcanic", "Lassen Volcanic", "California"],
  ["mammoth-cave", "Mammoth Cave", "Kentucky"],
  ["mesa-verde", "Mesa Verde", "Colorado"],
  ["mount-rainier", "Mount Rainier", "Washington"],
  ["new-river-gorge", "New River Gorge", "West Virginia"],
  ["north-cascades", "North Cascades", "Washington"],
  ["olympic", "Olympic", "Washington"],
  ["petrified-forest", "Petrified Forest", "Arizona"],
  ["pinnacles", "Pinnacles", "California"],
  ["redwood", "Redwood", "California"],
  ["rocky-mountain", "Rocky Mountain", "Colorado"],
  ["saguaro", "Saguaro", "Arizona"],
  ["sequoia", "Sequoia", "California"],
  ["shenandoah", "Shenandoah", "Virginia"],
  ["theodore-roosevelt", "Theodore Roosevelt", "North Dakota"],
  ["virgin-islands", "Virgin Islands", "U.S. Virgin Islands"],
  ["voyageurs", "Voyageurs", "Minnesota"],
  ["white-sands", "White Sands", "New Mexico"],
  ["wind-cave", "Wind Cave", "South Dakota"],
  ["wrangell-st-elias", "Wrangell-St. Elias", "Alaska"],
  ["yellowstone", "Yellowstone", "Wyoming / Montana / Idaho"],
  ["yosemite", "Yosemite", "California"],
  ["zion", "Zion", "Utah"]
].map(([slug, name, region]) => ({
  id: `park-${slug}`,
  slug,
  name,
  type: "park",
  meta: `${region} national park`,
  coordinates: parkCoordinates[slug]
}));

const appState = {
  view: "all",
  search: "",
  visitedOnly: false,
  visited: loadVisited()
};

const elements = {
  statesGrid: document.querySelector("#states-grid"),
  parksGrid: document.querySelector("#parks-grid"),
  map: document.querySelector("#us-map"),
  tooltip: document.querySelector("#tooltip"),
  statesProgress: document.querySelector("#states-progress"),
  parksProgress: document.querySelector("#parks-progress"),
  allProgress: document.querySelector("#all-progress"),
  statesBar: document.querySelector("#states-bar"),
  parksBar: document.querySelector("#parks-bar"),
  travelLevel: document.querySelector("#travel-level"),
  mapCaption: document.querySelector("#map-caption"),
  resultsCaption: document.querySelector("#results-caption"),
  searchInput: document.querySelector("#search-input"),
  visitedOnly: document.querySelector("#visited-only"),
  clearAll: document.querySelector("#clear-all"),
  savePdf: document.querySelector("#save-pdf"),
  statesCaption: document.querySelector("#states-caption"),
  parksCaption: document.querySelector("#parks-caption"),
  segments: [...document.querySelectorAll(".segment")],
  template: document.querySelector("#card-template")
};

const renderedNodes = {
  stateGroups: [],
  parkGroups: [],
  listCards: []
};

function loadVisited() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveVisited() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...appState.visited]));
}

function toggleVisited(id) {
  if (appState.visited.has(id)) appState.visited.delete(id);
  else appState.visited.add(id);
  saveVisited();
  updateUI();
}

function showTooltip(event, label) {
  const rect = elements.map.getBoundingClientRect();
  elements.tooltip.textContent = label;
  elements.tooltip.style.left = `${event.clientX - rect.left}px`;
  elements.tooltip.style.top = `${event.clientY - rect.top}px`;
  elements.tooltip.classList.add("visible");
}

function moveTooltip(event) {
  const rect = elements.map.getBoundingClientRect();
  elements.tooltip.style.left = `${event.clientX - rect.left}px`;
  elements.tooltip.style.top = `${event.clientY - rect.top}px`;
}

function hideTooltip() {
  elements.tooltip.classList.remove("visible");
}

function createCard(item) {
  const node = elements.template.content.firstElementChild.cloneNode(true);
  node.dataset.id = item.id;
  node.dataset.type = item.type;
  node.dataset.search = `${item.name} ${item.meta} ${item.code ?? ""}`.toLowerCase();
  node.querySelector(".place-type").textContent = item.type === "state" ? "State" : "National Park";
  node.querySelector(".place-name").textContent = item.name;
  node.querySelector(".place-meta").textContent = item.meta;
  node.addEventListener("click", () => toggleVisited(item.id));
  renderedNodes.listCards.push(node);
  return node;
}

function renderLists() {
  states.forEach((item) => elements.statesGrid.appendChild(createCard(item)));
  parks.forEach((item) => elements.parksGrid.appendChild(createCard(item)));
}

function createParkNode(item, point) {
  const button = document.createElement("button");
  const icon = document.createElement("img");

  button.type = "button";
  button.className = "park-marker";
  button.dataset.id = item.id;
  button.dataset.type = item.type;
  button.dataset.search = `${item.name} ${item.meta}`.toLowerCase();
  button.setAttribute("aria-label", item.name);
  button.style.left = `${(point[0] / MAP_WIDTH) * 100}%`;
  button.style.top = `${(point[1] / MAP_HEIGHT) * 100}%`;
  button.style.transform = "translate(-50%, -50%)";

  icon.className = "park-icon";
  icon.src = "./nps_logo_clean.png?v=1";
  icon.alt = "";

  button.appendChild(icon);
  button.addEventListener("click", () => toggleVisited(item.id));
  button.addEventListener("mouseenter", (event) => showTooltip(event, item.name));
  button.addEventListener("mousemove", moveTooltip);
  button.addEventListener("mouseleave", hideTooltip);

  renderedNodes.parkGroups.push(button);
  return button;
}

async function renderMap() {
  const us = window.US_ATLAS_STATES;
  if (!us) {
    throw new Error("Missing local atlas data");
  }
  const path = d3.geoPath();
  const statesFeatures = topojson.feature(us, us.objects.states).features.filter((feature) => {
    const code = stateFipsToCode[String(feature.id).padStart(2, "0")];
    return Boolean(code);
  });
  const nationFeature = topojson.feature(us, us.objects.nation);

  const svg = d3.select(elements.map)
    .append("svg")
    .attr("viewBox", `0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`)
    .attr("role", "img")
    .attr("aria-label", "United States travel map");

  svg.append("defs");

  svg.append("path")
    .datum(nationFeature)
    .attr("class", "nation-outline")
    .attr("d", path);

  const stateGroups = svg.append("g")
    .attr("class", "states-layer")
    .selectAll("g")
    .data(statesFeatures)
    .join("g")
    .attr("class", "state-group");

  stateGroups.each(function(feature) {
    const group = d3.select(this);
    const code = stateFipsToCode[String(feature.id).padStart(2, "0")];
    const state = states.find((item) => item.code === code);
    const centroid = path.centroid(feature);
    const [dx, dy] = stateLabelOffsets[code] ?? [0, 0];

    group
      .attr("data-id", state.id)
      .attr("data-type", "state")
      .attr("data-search", `${state.name} ${state.code}`.toLowerCase());

    group.append("path")
      .attr("class", "state-path")
      .attr("d", path(feature))
      .on("click", () => toggleVisited(state.id))
      .on("mouseenter", (event) => showTooltip(event, state.name))
      .on("mousemove", moveTooltip)
      .on("mouseleave", hideTooltip);

    group.append("text")
      .attr("class", "state-label")
      .attr("x", centroid[0] + dx)
      .attr("y", centroid[1] + dy)
      .text(state.code);

    renderedNodes.stateGroups.push(group.node());
  });

  const overlay = document.createElement("div");
  overlay.className = "parks-overlay";
  elements.map.appendChild(overlay);

  parks.forEach((item) => {
    const point = atlasProjection(item.coordinates);
    if (!point) return;
    overlay.appendChild(createParkNode(item, point));
  });
}

function updateProgress() {
  const visitedStates = states.filter((item) => appState.visited.has(item.id)).length;
  const visitedParks = parks.filter((item) => appState.visited.has(item.id)).length;
  const allVisited = visitedStates + visitedParks;

  elements.statesProgress.textContent = `${visitedStates} / ${states.length}`;
  elements.parksProgress.textContent = `${visitedParks} / ${parks.length}`;
  elements.allProgress.textContent = `${allVisited} / ${states.length + parks.length}`;
  elements.statesBar.style.width = `${(visitedStates / states.length) * 100}%`;
  elements.parksBar.style.width = `${(visitedParks / parks.length) * 100}%`;
  elements.statesCaption.textContent = `${visitedStates} visited`;
  elements.parksCaption.textContent = `${visitedParks} visited`;

  if (allVisited === 0) elements.travelLevel.textContent = "Ready for the first pin.";
  else if (allVisited < 15) elements.travelLevel.textContent = "A promising start to a great American travel story.";
  else if (allVisited < 40) elements.travelLevel.textContent = "This map is starting to feel richly traveled.";
  else elements.travelLevel.textContent = "This is an impressive national footprint already.";
}

function updateSegments() {
  elements.segments.forEach((button) => {
    button.classList.toggle("active", button.dataset.view === appState.view);
  });
}

function isVisible(type, search, visited, haystack) {
  const matchesView = appState.view === "all" || type === appState.view.slice(0, -1);
  const matchesSearch = !search || haystack.includes(search);
  const matchesVisited = !appState.visitedOnly || visited;
  return matchesView && matchesSearch && matchesVisited;
}

function updateNodeCollection(nodes) {
  const search = appState.search.trim().toLowerCase();

  nodes.forEach((node) => {
    const id = node.dataset.id;
    const type = node.dataset.type;
    const visited = appState.visited.has(id);
    const visible = isVisible(type, search, visited, node.dataset.search);

    node.classList.toggle("visited", visited);
    node.classList.toggle("filtered-out", !visible);
  });
}

function updateUI() {
  updateProgress();
  updateSegments();
  updateNodeCollection(renderedNodes.listCards);
  updateNodeCollection(renderedNodes.stateGroups);
  updateNodeCollection(renderedNodes.parkGroups);

  const search = appState.search.trim().toLowerCase();
  const matchingStates = states.filter((item) => isVisible(item.type, search, appState.visited.has(item.id), `${item.name} ${item.code}`.toLowerCase())).length;
  const matchingParks = parks.filter((item) => isVisible(item.type, search, appState.visited.has(item.id), `${item.name} ${item.meta}`.toLowerCase())).length;

  elements.resultsCaption.textContent = `${matchingStates} states and ${matchingParks} parks match the current view.`;
  elements.mapCaption.textContent =
    appState.view === "states"
      ? "Real state boundaries stay in focus."
      : appState.view === "parks"
        ? "National park markers stay in focus."
        : "Real state boundaries are clickable, and park markers are placed on the matching map locations.";
}

function saveMapAsPdf() {
  const previousTitle = document.title;
  document.title = "usa-travel-map";
  window.print();
  window.setTimeout(() => {
    document.title = previousTitle;
  }, 200);
}

function bindEvents() {
  elements.segments.forEach((button) => {
    button.addEventListener("click", () => {
      appState.view = button.dataset.view;
      updateUI();
    });
  });

  elements.searchInput.addEventListener("input", (event) => {
    appState.search = event.target.value;
    updateUI();
  });

  elements.visitedOnly.addEventListener("change", (event) => {
    appState.visitedOnly = event.target.checked;
    updateUI();
  });

  elements.clearAll.addEventListener("click", () => {
    if (!window.confirm("Reset all visited states and parks?")) return;
    appState.visited.clear();
    saveVisited();
    updateUI();
  });

  elements.savePdf.addEventListener("click", saveMapAsPdf);
}

async function init() {
  renderLists();
  bindEvents();
  await renderMap();
  updateUI();
}

init().catch((error) => {
  console.error(error);
  elements.mapCaption.textContent = "The map failed to load. Running this from a local server usually fixes it.";
});
