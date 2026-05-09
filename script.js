const vehicles = [
  {
    make: "Chevrolet",
    model: "Corvette",
    trim: "Stingray Z51",
    year: 2026,
    bodyStyle: "Mid-engine coupe",
    engine: "6.2L LT2 naturally aspirated V8",
    cylinders: 8,
    aspiration: "Naturally aspirated",
    horsepower: 495,
    torque: 470,
    transmission: "8-speed dual-clutch",
    drivetrain: "RWD",
    zeroToSixty: 2.9,
    quarterMile: 11.2,
    topSpeed: 194,
    startingPrice: 70000,
    curbWeight: null,
    notableHardware:
      "Mid-engine layout, available Z51 performance package, electronic limited-slip differential, Magnetic Selective Ride Control 4.0 available.",
    techHighlights:
      "Driver mode selector, configurable displays, wireless phone projection, and track-oriented performance data features by package.",
    bestUse: ["value", "daily"],
    sources: [
      {
        label: "Chevrolet Stingray",
        url: "https://www.chevrolet.com/performance/corvette/stingray",
      },
    ],
  },
  {
    make: "Chevrolet",
    model: "Corvette",
    trim: "Z06",
    year: 2026,
    bodyStyle: "Mid-engine coupe",
    engine: "5.5L LT6 flat-plane naturally aspirated V8",
    cylinders: 8,
    aspiration: "Naturally aspirated",
    horsepower: 670,
    torque: 460,
    transmission: "8-speed dual-clutch",
    drivetrain: "RWD",
    zeroToSixty: 2.6,
    quarterMile: 10.6,
    topSpeed: null,
    startingPrice: 120300,
    curbWeight: null,
    notableHardware:
      "Flat-plane crank LT6, race-derived chassis tuning, wide-body aero, available carbon-fiber wheels and track-focused tire packages.",
    techHighlights:
      "Three-screen 2026 cockpit, performance drive modes, auxiliary touchscreen, Google built-in compatibility, and wireless charging.",
    bestUse: ["track"],
    sources: [
      {
        label: "Chevrolet Z06",
        url: "https://www.chevrolet.com/performance/corvette/z06",
      },
    ],
  },
  {
    make: "Chevrolet",
    model: "Corvette",
    trim: "ZR1",
    year: 2026,
    bodyStyle: "Mid-engine coupe",
    engine: "5.5L LT7 twin-turbo flat-plane V8",
    cylinders: 8,
    aspiration: "Twin-turbocharged",
    horsepower: 1064,
    torque: 828,
    transmission: "8-speed dual-clutch",
    drivetrain: "RWD",
    zeroToSixty: 2.3,
    quarterMile: 9.6,
    topSpeed: 233,
    startingPrice: 185000,
    curbWeight: null,
    notableHardware:
      "Twin-turbo LT7, high-downforce aero strategy, extensive cooling work, carbon-ceramic braking hardware by configuration.",
    techHighlights:
      "Three-display 2026 cockpit, Z Mode, driver mode selector, wireless projection, and Google built-in compatibility.",
    bestUse: ["output", "track"],
    sources: [
      {
        label: "Chevrolet ZR1",
        url: "https://www.chevrolet.com/performance/corvette/zr1",
      },
    ],
  },
  {
    make: "Ford",
    model: "Mustang",
    trim: "EcoBoost Fastback",
    year: 2026,
    bodyStyle: "Front-engine coupe",
    engine: "2.3L EcoBoost turbocharged inline-four",
    cylinders: 4,
    aspiration: "Turbocharged",
    horsepower: 315,
    torque: 350,
    transmission: "10-speed automatic",
    drivetrain: "RWD",
    zeroToSixty: null,
    quarterMile: null,
    topSpeed: null,
    startingPrice: null,
    curbWeight: null,
    notableHardware:
      "Turbo four-cylinder, independent rear suspension, available performance packages, limited-slip rear axle.",
    techHighlights:
      "12.4-inch digital cluster, 13.2-inch touchscreen, SYNC 4, selectable drive modes, and Track Apps by configuration.",
    bestUse: ["daily"],
    sources: [
      {
        label: "Ford Mustang",
        url: "https://www.ford.com/cars/mustang/models/dark-horse/",
      },
    ],
  },
  {
    make: "Ford",
    model: "Mustang",
    trim: "GT",
    year: 2026,
    bodyStyle: "Front-engine coupe",
    engine: "5.0L Gen-4 Coyote naturally aspirated V8",
    cylinders: 8,
    aspiration: "Naturally aspirated",
    horsepower: 486,
    torque: 418,
    transmission: "6-speed manual / 10-speed automatic",
    drivetrain: "RWD",
    zeroToSixty: null,
    quarterMile: null,
    topSpeed: null,
    startingPrice: null,
    curbWeight: null,
    notableHardware:
      "Active exhaust output rating, independent rear suspension, available GT Performance Package, Brembo brakes by package.",
    techHighlights:
      "Digital cockpit, selectable drive modes, Track Apps, launch control by package, and Remote Rev on automatic cars.",
    bestUse: ["manual", "value"],
    sources: [
      {
        label: "Ford Mustang",
        url: "https://www.ford.com/cars/mustang/models/dark-horse/",
      },
    ],
  },
  {
    make: "Ford",
    model: "Mustang",
    trim: "Dark Horse",
    year: 2026,
    bodyStyle: "Front-engine coupe",
    engine: "5.0L modified Coyote naturally aspirated V8",
    cylinders: 8,
    aspiration: "Naturally aspirated",
    horsepower: 500,
    torque: 418,
    transmission: "TREMEC 6-speed manual / 10-speed automatic",
    drivetrain: "RWD",
    zeroToSixty: null,
    quarterMile: null,
    topSpeed: null,
    startingPrice: null,
    curbWeight: null,
    notableHardware:
      "TREMEC TR-3160 manual, MagneRide damping, Torsen limited-slip differential, larger Brembo front brakes, powertrain coolers.",
    techHighlights:
      "Drift brake, Track Apps, configurable digital cluster, 13.2-inch center screen, no-lift-shift support on manual cars.",
    bestUse: ["manual", "track"],
    sources: [
      {
        label: "Ford Dark Horse",
        url: "https://www.ford.com/cars/mustang/models/dark-horse/",
      },
    ],
  },
  {
    make: "Dodge",
    model: "Charger SIXPACK",
    trim: "R/T",
    year: 2026,
    bodyStyle: "Liftback coupe/sedan",
    engine: "3.0L Hurricane twin-turbo inline-six",
    cylinders: 6,
    aspiration: "Twin-turbocharged",
    horsepower: 420,
    torque: 468,
    transmission: "8-speed automatic",
    drivetrain: "AWD",
    zeroToSixty: 4.6,
    quarterMile: 12.9,
    topSpeed: null,
    startingPrice: 49995,
    curbWeight: null,
    notableHardware:
      "Standard-output Hurricane inline-six, standard AWD, front-axle disconnect capability, mechanical limited-slip rear differential.",
    techHighlights:
      "Multi-energy Charger platform, digital cluster, large infotainment display, drive modes, and hidden-hatch cargo flexibility.",
    bestUse: ["daily", "value"],
    sources: [
      {
        label: "Stellantis R/T release",
        url: "https://www.prnewswire.com/news-releases/sixpack-powered-2026-dodge-charger-rt-delivers-most-entry-level-horsepower-of-any-muscle-car-expands-charger-multi-energy-lineup-302708303.html",
      },
    ],
  },
  {
    make: "Dodge",
    model: "Charger SIXPACK",
    trim: "Scat Pack",
    year: 2026,
    bodyStyle: "Liftback coupe/sedan",
    engine: "3.0L Hurricane high-output twin-turbo inline-six",
    cylinders: 6,
    aspiration: "Twin-turbocharged",
    horsepower: 550,
    torque: 531,
    transmission: "8-speed automatic",
    drivetrain: "AWD",
    zeroToSixty: 3.9,
    quarterMile: 12.2,
    topSpeed: 177,
    startingPrice: 56990,
    curbWeight: 4816,
    notableHardware:
      "High-output twin-turbo inline-six, standard AWD with rear-drive behavior available, mechanical LSD, available six-piston Brembo brakes.",
    techHighlights:
      "Performance pages, digital cluster, 12.3-inch infotainment, launch/line-lock features by configuration, liftback utility.",
    bestUse: ["daily", "value"],
    sources: [
      {
        label: "Road & Track SIXPACK",
        url: "https://www.roadandtrack.com/news/a65627843/2026-dodge-charger-sixpack-models/",
      },
    ],
  },
  {
    make: "Cadillac",
    model: "CT4-V",
    trim: "Blackwing",
    year: 2026,
    bodyStyle: "Sport sedan",
    engine: "3.6L twin-turbo V6",
    cylinders: 6,
    aspiration: "Twin-turbocharged",
    horsepower: 472,
    torque: 445,
    transmission: "6-speed manual / 10-speed automatic",
    drivetrain: "RWD",
    zeroToSixty: 3.9,
    quarterMile: null,
    topSpeed: 189,
    startingPrice: 63600,
    curbWeight: null,
    notableHardware:
      "Twin-turbo V6, standard manual transmission, Magnetic Ride Control, Brembo braking, rear-drive chassis, Performance Traction Management.",
    techHighlights:
      "Performance Data Recorder available, head-up display, configurable cluster, V-Mode controls, and track telemetry features.",
    bestUse: ["manual", "daily"],
    sources: [
      {
        label: "Cadillac CT4-V Blackwing",
        url: "https://www.cadillac.com/sedans/ct4-v-blackwing",
      },
    ],
  },
  {
    make: "Cadillac",
    model: "CT5-V",
    trim: "Blackwing",
    year: 2026,
    bodyStyle: "Sport sedan",
    engine: "6.2L supercharged V8",
    cylinders: 8,
    aspiration: "Supercharged",
    horsepower: 668,
    torque: 659,
    transmission: "6-speed manual / 10-speed automatic",
    drivetrain: "RWD",
    zeroToSixty: 3.4,
    quarterMile: null,
    topSpeed: 200,
    startingPrice: null,
    curbWeight: 4143,
    notableHardware:
      "Hand-built supercharged V8, standard manual transmission, electronic limited-slip differential, Magnetic Ride Control, Brembo brakes.",
    techHighlights:
      "Performance Traction Management, available Performance Data Recorder, V-Mode, configurable cluster, and track-focused calibration.",
    bestUse: ["manual", "daily", "track"],
    sources: [
      {
        label: "Cadillac CT5-V specs",
        url: "https://es.cadillac.com/sedans/ct5-v-blackwing/specs",
      },
      {
        label: "Car and Driver Lightning Lap",
        url: "https://www.caranddriver.com/features/a70257175/2026-cadillac-ct5-v-blackwing-precision-package-lightning-lap-2026/",
      },
    ],
  },
];

const state = {
  filters: {
    make: "all",
    bodyStyle: "all",
    drivetrain: "all",
    transmission: "all",
    aspiration: "all",
    cylinders: "all",
    price: "all",
  },
  sortKey: "horsepower",
  sortDirection: "desc",
};

const ascendingDefaultSortKeys = new Set([
  "name",
  "startingPrice",
  "zeroToSixty",
  "quarterMile",
  "curbWeight",
  "powerToWeight",
]);

const formatters = {
  hp: (value) => (value == null ? "N/A" : `${value.toLocaleString()} hp`),
  torque: (value) => (value == null ? "N/A" : `${value.toLocaleString()} lb-ft`),
  money: (value) => (value == null ? "N/A" : `$${value.toLocaleString()}`),
  seconds: (value) => (value == null ? "N/A" : `${value.toFixed(1)} sec`),
  mph: (value) => (value == null ? "N/A" : `${value.toLocaleString()} mph`),
  pounds: (value) => (value == null ? "N/A" : `${value.toLocaleString()} lb`),
  ratio: (value) => (value == null ? "N/A" : `${value.toFixed(2)} lb/hp`),
};

const withComputedData = vehicles.map((vehicle) => ({
  ...vehicle,
  name: `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`,
  image: `${vehicle.make} ${vehicle.model} ${vehicle.trim} technical silhouette`,
  powerToWeight:
    vehicle.curbWeight && vehicle.horsepower ? vehicle.curbWeight / vehicle.horsepower : null,
}));

const filterElements = {
  make: document.querySelector("#make-filter"),
  bodyStyle: document.querySelector("#body-filter"),
  drivetrain: document.querySelector("#drivetrain-filter"),
  transmission: document.querySelector("#transmission-filter"),
  aspiration: document.querySelector("#aspiration-filter"),
  cylinders: document.querySelector("#cylinders-filter"),
  price: document.querySelector("#price-filter"),
};

const tableBody = document.querySelector("#comparison-body");
const cardsGrid = document.querySelector("#cards-grid");
const bestGrid = document.querySelector("#best-grid");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const sourceList = document.querySelector("#source-list");
const heroHp = document.querySelector("#hero-hp");
const heroManuals = document.querySelector("#hero-manuals");

function uniqueValues(key) {
  return [...new Set(withComputedData.map((vehicle) => vehicle[key]))].sort((a, b) =>
    String(a).localeCompare(String(b), undefined, { numeric: true }),
  );
}

function populateFilters() {
  const options = {
    make: uniqueValues("make"),
    bodyStyle: uniqueValues("bodyStyle"),
    drivetrain: uniqueValues("drivetrain"),
    transmission: [
      "Manual available",
      "Automatic only",
      "Dual-clutch",
      "10-speed automatic",
      "8-speed automatic",
    ],
    aspiration: uniqueValues("aspiration"),
    cylinders: uniqueValues("cylinders"),
  };

  Object.entries(options).forEach(([key, values]) => {
    values.forEach((value) => {
      const option = document.createElement("option");
      option.value = String(value);
      option.textContent = key === "cylinders" ? `${value} cylinders` : value;
      filterElements[key].append(option);
    });
  });
}

function matchesTransmission(vehicle, filterValue) {
  if (filterValue === "all") return true;
  const transmission = vehicle.transmission.toLowerCase();
  const normalizedFilter = filterValue.toLowerCase();
  if (filterValue === "Manual available") return transmission.includes("manual");
  if (filterValue === "Automatic only") return !transmission.includes("manual");
  return transmission.includes(normalizedFilter);
}

function matchesPrice(vehicle, filterValue) {
  if (filterValue === "all") return true;
  if (vehicle.startingPrice == null) return false;
  if (filterValue === "under-60") return vehicle.startingPrice < 60000;
  if (filterValue === "60-100") return vehicle.startingPrice >= 60000 && vehicle.startingPrice < 100000;
  return vehicle.startingPrice >= 100000;
}

function filteredVehicles() {
  return withComputedData
    .filter((vehicle) => {
      return (
        (state.filters.make === "all" || vehicle.make === state.filters.make) &&
        (state.filters.bodyStyle === "all" || vehicle.bodyStyle === state.filters.bodyStyle) &&
        (state.filters.drivetrain === "all" || vehicle.drivetrain === state.filters.drivetrain) &&
        matchesTransmission(vehicle, state.filters.transmission) &&
        (state.filters.aspiration === "all" || vehicle.aspiration === state.filters.aspiration) &&
        (state.filters.cylinders === "all" || String(vehicle.cylinders) === state.filters.cylinders) &&
        matchesPrice(vehicle, state.filters.price)
      );
    })
    .sort((a, b) => compareVehicles(a, b));
}

function compareVehicles(a, b) {
  const direction = state.sortDirection === "asc" ? 1 : -1;
  const aValue = a[state.sortKey];
  const bValue = b[state.sortKey];

  if (aValue == null && bValue == null) return a.name.localeCompare(b.name);
  if (aValue == null) return 1;
  if (bValue == null) return -1;

  if (typeof aValue === "number" && typeof bValue === "number") {
    return (aValue - bValue) * direction;
  }

  return String(aValue).localeCompare(String(bValue)) * direction;
}

function renderTable(vehiclesToRender) {
  tableBody.innerHTML = vehiclesToRender
    .map(
      (vehicle) => `
        <tr>
          <td class="vehicle-name">
            ${vehicle.make} ${vehicle.model}
            <span class="subtext">${vehicle.trim} | ${vehicle.bodyStyle}</span>
          </td>
          <td>${formatters.hp(vehicle.horsepower)}</td>
          <td>${formatters.torque(vehicle.torque)}</td>
          <td>${formatters.money(vehicle.startingPrice)}</td>
          <td>${formatters.seconds(vehicle.zeroToSixty)}</td>
          <td>${formatters.mph(vehicle.topSpeed)}</td>
          <td>${formatters.pounds(vehicle.curbWeight)}</td>
          <td>${formatters.ratio(vehicle.powerToWeight)}</td>
          <td>${vehicle.transmission}</td>
          <td>${vehicle.drivetrain}</td>
          <td>${vehicle.engine}</td>
        </tr>
      `,
    )
    .join("");
}

function renderCards(vehiclesToRender) {
  cardsGrid.innerHTML = vehiclesToRender
    .map(
      (vehicle) => `
        <article class="vehicle-card">
          <div class="spec-plate ${vehicle.make.toLowerCase()}" role="img" aria-label="${vehicle.image}">
            <div class="plate-top">
              <span>${vehicle.year} ${vehicle.make}</span>
              <strong>${vehicle.bodyStyle}</strong>
            </div>
            <div>
              <h3>${vehicle.model} ${vehicle.trim}</h3>
              <div class="plate-metrics">
                <div class="plate-metric">
                  <span>Output</span>
                  <strong>${formatters.hp(vehicle.horsepower)}</strong>
                </div>
                <div class="plate-metric">
                  <span>Torque</span>
                  <strong>${formatters.torque(vehicle.torque)}</strong>
                </div>
                <div class="plate-metric">
                  <span>0-60</span>
                  <strong>${formatters.seconds(vehicle.zeroToSixty)}</strong>
                </div>
              </div>
            </div>
          </div>
          <div class="card-body">
            <div class="card-kpis">
              <div class="kpi"><span>MSRP</span><strong>${formatters.money(vehicle.startingPrice)}</strong></div>
              <div class="kpi"><span>Speed</span><strong>${formatters.mph(vehicle.topSpeed)}</strong></div>
              <div class="kpi"><span>Drive</span><strong>${vehicle.drivetrain}</strong></div>
              <div class="kpi"><span>lb/hp</span><strong>${formatters.ratio(vehicle.powerToWeight)}</strong></div>
            </div>
            <div class="note-grid">
              <p><strong>Powertrain:</strong> ${vehicle.engine}; ${vehicle.aspiration.toLowerCase()}.</p>
              <p><strong>Hardware:</strong> ${vehicle.notableHardware}</p>
              <p><strong>Tech:</strong> ${vehicle.techHighlights}</p>
            </div>
            <div class="source-links">
              ${vehicle.sources
                .map((source) => `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label}</a>`)
                .join("")}
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderBestFor() {
  const highestOutput = [...withComputedData].sort((a, b) => b.horsepower - a.horsepower)[0];
  const quickest = [...withComputedData]
    .filter((vehicle) => vehicle.zeroToSixty != null)
    .sort((a, b) => a.zeroToSixty - b.zeroToSixty)[0];
  const manual = withComputedData.find((vehicle) => vehicle.trim === "Dark Horse");
  const daily = withComputedData.find((vehicle) => vehicle.trim === "Scat Pack");
  const value = [...withComputedData]
    .filter((vehicle) => vehicle.startingPrice && vehicle.horsepower)
    .sort((a, b) => a.startingPrice / a.horsepower - b.startingPrice / b.horsepower)[0];

  const cards = [
    {
      label: "Highest output",
      vehicle: highestOutput,
      note: `${formatters.hp(highestOutput.horsepower)} from a twin-turbo flat-plane V8.`,
    },
    {
      label: "Quickest launch",
      vehicle: quickest,
      note: `${formatters.seconds(quickest.zeroToSixty)} manufacturer 0-60 claim.`,
    },
    {
      label: "Manual purist",
      vehicle: manual,
      note: "TREMEC manual, MagneRide, and track cooling hardware.",
    },
    {
      label: "Daily utility",
      vehicle: daily,
      note: "AWD, liftback cargo access, and serious straight-line output.",
    },
    {
      label: "Value per HP",
      vehicle: value,
      note: `${formatters.money(value.startingPrice)} entry price with ${formatters.hp(value.horsepower)}.`,
    },
  ];

  bestGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="best-card">
          <span>${card.label}</span>
          <strong>${card.vehicle.make} ${card.vehicle.model} ${card.vehicle.trim}</strong>
          <p>${card.note}</p>
        </article>
      `,
    )
    .join("");
}

function renderSources() {
  const sourceMap = new Map();
  withComputedData.forEach((vehicle) => {
    vehicle.sources.forEach((source) => sourceMap.set(source.url, source.label));
  });

  sourceList.innerHTML = [...sourceMap.entries()]
    .map(([url, label]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`)
    .join("");
}

function renderHeroStats() {
  const highestOutput = [...withComputedData].sort((a, b) => b.horsepower - a.horsepower)[0];
  const manualCount = withComputedData.filter((vehicle) =>
    vehicle.transmission.toLowerCase().includes("manual"),
  ).length;
  heroHp.textContent = `${highestOutput.horsepower.toLocaleString()} hp`;
  heroManuals.textContent = `${manualCount}`;
}

function render() {
  const visibleVehicles = filteredVehicles();
  resultCount.textContent = `${visibleVehicles.length} ${visibleVehicles.length === 1 ? "vehicle" : "vehicles"}`;
  emptyState.hidden = visibleVehicles.length > 0;
  renderTable(visibleVehicles);
  renderCards(visibleVehicles);
  updateSortIndicators();
}

function updateSortIndicators() {
  document.querySelectorAll("th button[data-sort]").forEach((button) => {
    if (button.dataset.sort === state.sortKey) {
      button.setAttribute("aria-sort", state.sortDirection === "asc" ? "ascending" : "descending");
    } else {
      button.removeAttribute("aria-sort");
    }
  });
}

document.querySelector("#filters").addEventListener("change", (event) => {
  if (!event.target.matches("select")) return;
  state.filters[event.target.name] = event.target.value;
  render();
});

document.querySelector("#filters").addEventListener("reset", () => {
  window.setTimeout(() => {
    Object.keys(state.filters).forEach((key) => {
      state.filters[key] = "all";
    });
    render();
  }, 0);
});

document.querySelectorAll("th button[data-sort]").forEach((button) => {
  button.addEventListener("click", () => {
    const nextKey = button.dataset.sort;
    if (state.sortKey === nextKey) {
      state.sortDirection = state.sortDirection === "asc" ? "desc" : "asc";
    } else {
      state.sortKey = nextKey;
      state.sortDirection = ascendingDefaultSortKeys.has(nextKey) ? "asc" : "desc";
    }
    render();
  });
});

populateFilters();
renderHeroStats();
renderBestFor();
renderSources();
render();
