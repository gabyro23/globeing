// Data for the "Connections" geography game: a bank of 16-country boards,
// each split into 4 groups of 4 (easy → hard, yellow/green/blue/purple),
// plus a shared country lookup (display name + a short "did you know"
// fact) keyed by ISO3 so puzzles can reuse the same country without
// repeating its text.
//
// Design notes (see claude/Decisiones de diseño - Rediseño v2.md, the
// "Play" conventions already used by Crosswords and Guess the country):
// every puzzle is built so at least one country is a deliberate trap —
// it genuinely fits a different category in the SAME board, not just the
// one it's filed under. That's the whole point: the game rewards reading
// closely, not just pattern-matching.
//
// This is an initial bank (8 boards) rather than a full year like
// lib/dailyFact.js's 365 — lib/connectionsEngine.js cycles through it by
// an ever-increasing puzzle number, so content repeats every 8 days
// until more boards are added here.

export const COUNTRIES = {
  BOL: {
    name: "Bolivia",
    fact: "Bolivia has two capitals: Sucre is the constitutional capital, while La Paz, the seat of government, sits so high in the Andes it's the highest administrative capital in the world.",
  },
  PRY: {
    name: "Paraguay",
    fact: "Paraguay is one of only two landlocked countries in South America, and more than 90% of its population speaks Guaraní, an indigenous language, alongside Spanish.",
  },
  MNG: {
    name: "Mongolia",
    fact: "Mongolia is the world's least densely populated sovereign country, and roughly a third of its population still lives a nomadic or semi-nomadic herding lifestyle.",
  },
  CHE: {
    name: "Switzerland",
    fact: "Switzerland's flag is one of only two in the world that's a perfect square — the other belongs to Vatican City.",
  },
  ECU: {
    name: "Ecuador",
    fact: "Ecuador is named after the equator, which runs right through it — and the summit of Mount Chimborazo, measured from the Earth's center, is the point on the planet's surface farthest from its core.",
  },
  KEN: {
    name: "Kenya",
    fact: "The equator cuts straight across Kenya, and the country is home to the Great Rift Valley, a dramatic crack in the Earth's crust visible from space.",
  },
  IDN: {
    name: "Indonesia",
    fact: "Indonesia is the world's largest archipelago, made up of more than 17,000 islands, and it straddles the equator across three time zones.",
  },
  GAB: {
    name: "Gabon",
    fact: "Gabon sits almost exactly on the equator and is covered in rainforest, with roughly 85% of its land still forested.",
  },
  MEX: {
    name: "Mexico",
    fact: "Mexico's flag eagle devours a snake while perched on a cactus — a scene from the Aztec legend that marked where the city of Tenochtitlan, now Mexico City, should be founded.",
  },
  ALB: {
    name: "Albania",
    fact: "Albania's flag features a black double-headed eagle, a symbol used by the 15th-century national hero Skanderbeg in his resistance against the Ottomans.",
  },
  EGY: {
    name: "Egypt",
    fact: "Egypt's flag carries the Eagle of Saladin, a symbol also used by several other Arab republics, between its red, white and black stripes.",
  },
  ZMB: {
    name: "Zambia",
    fact: "Zambia's flag shows an orange fish eagle in flight above a green, red and black shield — colors chosen to represent the nation's wealth, struggle and natural resources.",
  },
  PAN: {
    name: "Panama",
    fact: "Panama City shares its name with the country, and the Panama Canal that splits it connects the Atlantic and Pacific oceans through a system of locks completed in 1914.",
  },
  KWT: {
    name: "Kuwait",
    fact: "Kuwait City, like the country itself, takes its name from a small fort — \"kuwait\" means \"little fortress\" in Arabic — that once stood on the Persian Gulf coast.",
  },
  LUX: {
    name: "Luxembourg",
    fact: "Luxembourg is one of the world's smallest sovereign states, yet it's also landlocked and one of the richest countries per capita, thanks largely to banking and finance.",
  },
  SGP: {
    name: "Singapore",
    fact: "Singapore is a city-state — the city, the country and often the capital are all the same name, making it one of only a few city-states left in the world.",
  },
  MMR: {
    name: "Myanmar",
    fact: "Myanmar was known as Burma until the ruling military government renamed it in 1989, a change still debated by some who see it as illegitimate.",
  },
  SWZ: {
    name: "Eswatini",
    fact: "Eswatini's king renamed the country from Swaziland in 2018, saying the old name was too easily confused with Switzerland.",
  },
  MKD: {
    name: "North Macedonia",
    fact: "North Macedonia added \"North\" to its name in 2019 to resolve a decades-long dispute with Greece, which has its own region called Macedonia.",
  },
  BFA: {
    name: "Burkina Faso",
    fact: "Burkina Faso means \"land of upright/honest people\" — it was renamed from Upper Volta in 1984 by revolutionary leader Thomas Sankara.",
  },
  ARG: {
    name: "Argentina",
    fact: "Argentina's flag carries the \"Sun of May,\" a golden sun with a human face that also appears on Uruguay's flag — the two countries share the exact same symbol.",
  },
  URY: {
    name: "Uruguay",
    fact: "Uruguay's flag features the same Sun of May as Argentina's, said to represent the sun breaking through the clouds during a decisive 1810 protest in Buenos Aires.",
  },
  PHL: {
    name: "Philippines",
    fact: "The Philippines' flag has a golden sun with eight rays, one for each province that rebelled against Spanish rule in 1896, plus three stars for its main island groups.",
  },
  KGZ: {
    name: "Kyrgyzstan",
    fact: "Kyrgyzstan's flag shows a yellow sun with 40 rays, representing the 40 tribes said to have united to form the Kyrgyz people, around a stylized view of a yurt roof.",
  },
  POL: {
    name: "Poland",
    fact: "Poland's flag is simply white over red, colors that have represented the country since at least the 13th century.",
  },
  JPN: {
    name: "Japan",
    fact: "Japan's flag, a red circle on white, represents the sun — fitting for a country whose name, Nihon, translates to \"origin of the sun.\"",
  },
  AUT: {
    name: "Austria",
    fact: "Austria's red-white-red flag is one of the oldest national flags still in use, with a legend tracing it to a duke's blood-soaked tunic from a 12th-century crusade.",
  },
  MCO: {
    name: "Monaco",
    fact: "Monaco's flag is a simple red-over-white bicolor — identical in design to Indonesia's, though the two flags use slightly different proportions.",
  },
  VAT: {
    name: "Vatican City",
    fact: "Vatican City is the smallest internationally recognized state in the world, at just 0.44 square kilometers, and its flag is one of only two perfectly square ones.",
  },
  SMR: {
    name: "San Marino",
    fact: "San Marino claims to be the world's oldest surviving republic, founded, according to tradition, in the year 301.",
  },
  LIE: {
    name: "Liechtenstein",
    fact: "Liechtenstein abolished its army in 1868 and hasn't had one since — it's also one of only two doubly landlocked countries on Earth, bordered only by other landlocked nations.",
  },
  CAN: {
    name: "Canada",
    fact: "Canada's only land neighbor is the United States, yet it has the longest coastline of any country in the world, touching three oceans.",
  },
  PRT: {
    name: "Portugal",
    fact: "Portugal's only land border is with Spain, making it one of the few countries in the world with just a single neighbor.",
  },
  KOR: {
    name: "South Korea",
    fact: "South Korea's only land neighbor is North Korea, across one of the most heavily fortified borders on Earth, the Demilitarized Zone.",
  },
  HTI: {
    name: "Haiti",
    fact: "Haiti shares the island of Hispaniola with the Dominican Republic, its only land neighbor, and was the first country in the Americas to abolish slavery.",
  },
  RUS: {
    name: "Russia",
    fact: "Russia is the world's largest country by area, spanning 11 time zones and parts of both Europe and Asia.",
  },
  TUR: {
    name: "Turkey",
    fact: "Turkey straddles two continents — most of the country is in Asia, but Istanbul itself sits across the Bosphorus strait, split between Europe and Asia.",
  },
  KAZ: {
    name: "Kazakhstan",
    fact: "Kazakhstan is the world's largest landlocked country, and a sliver of its territory west of the Ural River is considered part of Europe.",
  },
  AUS: {
    name: "Australia",
    fact: "Australia is the only country that's also an entire continent, and cars there drive on the left, a holdover from British colonial rule.",
  },
  ZAF: {
    name: "South Africa",
    fact: "South Africa has three capital cities — Pretoria, Cape Town and Bloemfontein — splitting administrative, legislative and judicial power between them.",
  },
  THA: {
    name: "Thailand",
    fact: "Thailand is the only country in Southeast Asia never colonized by a European power, and like several former British-sphere countries, it drives on the left.",
  },
  NLD: {
    name: "Netherlands",
    fact: "The Netherlands means \"low lands\" — about a quarter of the country sits below sea level, held back by a vast system of dikes and dunes.",
  },
  PAK: {
    name: "Pakistan",
    fact: "Pakistan's name is often said to mean \"land of the pure,\" combining the Urdu/Persian word \"pak\" with the Persian suffix \"-stan,\" meaning \"land.\"",
  },
  SLV: {
    name: "El Salvador",
    fact: "El Salvador adopted the US dollar as its official currency in 2001, and became the first country to make Bitcoin legal tender in 2021.",
  },
  BHR: {
    name: "Bahrain",
    fact: "Bahrain is an archipelago of more than 30 islands, and its dinar, like several Gulf currencies, is divided into 1,000 fils rather than 100 cents.",
  },
  LBY: {
    name: "Libya",
    fact: "Libya's dinar is divided into 1,000 dirhams, and the country holds Africa's largest proven oil reserves.",
  },
  JOR: {
    name: "Jordan",
    fact: "Jordan's dinar, divided into 1,000 fils, is historically one of the most valuable currency units in the world by exchange rate.",
  },
  BRA: {
    name: "Brazil",
    fact: "Brazil is the world's largest producer and exporter of coffee, a position it has held for more than 150 years.",
  },
  CIV: {
    name: "Ivory Coast",
    fact: "Ivory Coast (Côte d'Ivoire) grows roughly 40% of the world's cocoa, making it by far the largest producer on Earth.",
  },
  VNM: {
    name: "Vietnam",
    fact: "Vietnam is one of the world's top exporters of black pepper and robusta coffee, output that transformed its economy after reforms in the late 1980s.",
  },
  BGD: {
    name: "Bangladesh",
    fact: "Bangladesh grows the vast majority of the world's jute, a fiber once so central to its economy it was nicknamed the \"golden fiber.\"",
  },
  LKA: {
    name: "Sri Lanka",
    fact: "Sri Lanka has two capitals: Colombo is the commercial hub, while Sri Jayawardenepura Kotte, a few miles away, is the official seat of government.",
  },
  COL: {
    name: "Colombia",
    fact: "Colombia is named after Christopher Columbus, even though he never actually set foot in the country.",
  },
  SAU: {
    name: "Saudi Arabia",
    fact: "Saudi Arabia is named after the House of Saud, the royal family that has ruled since the kingdom's founding in 1932 — one of the few countries named for a ruling family.",
  },
  AGO: {
    name: "Angola",
    fact: "Angola is one of several African nations where Portuguese, inherited from centuries of colonial rule, is the official language.",
  },
  MOZ: {
    name: "Mozambique",
    fact: "Mozambique is a Portuguese-speaking country on Africa's southeast coast, and uniquely for the region, it joined the Commonwealth despite no British colonial history.",
  },
  SWE: {
    name: "Sweden",
    fact: "Sweden switched from driving on the left to the right overnight on September 3, 1967 — a day known as \"Dagen H\" (\"H Day\").",
  },
  NGA: {
    name: "Nigeria",
    fact: "Nigeria switched from left-hand to right-hand traffic in 1972, and remains Africa's most populous country.",
  },
  WSM: {
    name: "Samoa",
    fact: "Samoa switched from right-hand to left-hand traffic in 2009 — the reverse of most countries that have ever changed — to make it easier to import cheaper cars from Australia and New Zealand.",
  },
  PER: {
    name: "Peru",
    fact: "Peru is one of the world's top producers of quinoa, a crop its Andean farmers have cultivated for thousands of years.",
  },
  DZA: {
    name: "Algeria",
    fact: "Algeria is Africa's largest country by area, with most of its territory covered by the Sahara Desert.",
  },
  MLI: {
    name: "Mali",
    fact: "Mali's north lies deep within the Sahara, and the country is home to Timbuktu, once a legendary center of Islamic scholarship and trade.",
  },
  TCD: {
    name: "Chad",
    fact: "Chad sits at the meeting point of the Sahara Desert and the Sahel, and Lake Chad, once one of Africa's largest lakes, has shrunk by over 90% since the 1960s.",
  },
  TZA: {
    name: "Tanzania",
    fact: "Tanzania is home to Mount Kilimanjaro, Africa's tallest peak and the world's tallest free-standing mountain, a dormant volcano capped in retreating glaciers.",
  },
  CHL: {
    name: "Chile",
    fact: "Chile's Ojos del Salado, on the border with Argentina, is the highest volcano on Earth and one of the most active high-altitude ones.",
  },
  NZL: {
    name: "New Zealand",
    fact: "New Zealand became the first self-governing country to give women the right to vote, in 1893.",
  },
  FIN: {
    name: "Finland",
    fact: "Finland was the first country in the world to grant women full political rights — both to vote and to stand for election — in 1906.",
  },
  NOR: {
    name: "Norway",
    fact: "Norway granted women the right to vote in 1913, among the earliest countries in the world to do so.",
  },
  DNK: {
    name: "Denmark",
    fact: "Denmark granted women full suffrage in 1915, part of a wave of Nordic countries leading on voting rights in the early 20th century.",
  },
  KHM: {
    name: "Cambodia",
    fact: "Cambodia is home to Angkor Wat, the largest religious monument in the world, built in the 12th century as a Hindu temple before becoming Buddhist.",
  },
  BTN: {
    name: "Bhutan",
    fact: "Bhutan measures its progress with a \"Gross National Happiness\" index instead of relying solely on GDP, and Vajrayana Buddhism is its state religion.",
  },
  SEN: {
    name: "Senegal",
    fact: "Senegal gained independence from France in 1960, part of a wave of 17 African nations that became independent that single year.",
  },
  CRI: {
    name: "Costa Rica",
    fact: "Costa Rica abolished its military entirely in 1948, redirecting the budget toward education and conservation — it now generates nearly all its electricity from renewable sources.",
  },
  ISL: {
    name: "Iceland",
    fact: "Iceland has no standing army, and sits directly on the Mid-Atlantic Ridge, where the North American and Eurasian tectonic plates are slowly pulling apart.",
  },
  CHN: {
    name: "China",
    fact: "China is the world's largest producer of tea, a drink first cultivated there thousands of years ago.",
  },
  GRC: {
    name: "Greece",
    fact: "Greece has one of the highest olive oil consumption rates per person in the world, and some of its olive trees are said to be over a thousand years old.",
  },
  TUN: {
    name: "Tunisia",
    fact: "Tunisia is one of the world's leading olive oil exporters, with groves that trace back to Roman-era plantings.",
  },
  MAR: {
    name: "Morocco",
    fact: "Morocco is a major olive oil producer and exporter, farming some groves on centuries-old mountain terraces.",
  },
  IRL: {
    name: "Ireland",
    fact: "Ireland has two official languages, Irish and English, though English is the everyday language for the vast majority of the population.",
  },
  IND: {
    name: "India",
    fact: "India is the world's largest producer of milk, a position built on hundreds of millions of small family-run dairy herds rather than industrial mega-farms.",
  },
  FRA: {
    name: "France",
    fact: "France is consistently among the world's top wine producers by volume, with centuries-old wine regions like Bordeaux and Burgundy still defining global style.",
  },
  ITA: {
    name: "Italy",
    fact: "Italy is one of the world's largest wine producers, often trading the top spot back and forth with France and Spain from one harvest to the next.",
  },
  ESP: {
    name: "Spain",
    fact: "Spain has more land devoted to vineyards than any other country on Earth, though France and Italy often out-produce it in total volume.",
  },
};

export const PUZZLES = [
  {
    categories: [
      { difficulty: "yellow", title: "Landlocked countries", members: ["BOL", "PRY", "MNG", "CHE"] },
      { difficulty: "green", title: "The equator runs through them", members: ["ECU", "KEN", "IDN", "GAB"] },
      { difficulty: "blue", title: "An eagle on the flag", members: ["MEX", "ALB", "EGY", "ZMB"] },
      { difficulty: "purple", title: "Capital shares the country's name", members: ["PAN", "KWT", "LUX", "SGP"] },
    ],
  },
  {
    categories: [
      { difficulty: "yellow", title: "Renamed in the last 50 years", members: ["MMR", "SWZ", "MKD", "BFA"] },
      { difficulty: "green", title: "The sun is on the flag", members: ["ARG", "URY", "PHL", "KGZ"] },
      { difficulty: "blue", title: "Flag is only red and white", members: ["POL", "JPN", "IDN", "AUT"] },
      { difficulty: "purple", title: "A microstate (under 500 km²)", members: ["MCO", "VAT", "SMR", "LIE"] },
    ],
  },
  {
    categories: [
      { difficulty: "yellow", title: "Borders exactly one country", members: ["CAN", "PRT", "KOR", "HTI"] },
      { difficulty: "green", title: "Spans two continents", members: ["RUS", "TUR", "EGY", "KAZ"] },
      { difficulty: "blue", title: "Drives on the left", members: ["JPN", "AUS", "ZAF", "THA"] },
      { difficulty: "purple", title: "Name means \"land of ___\"", members: ["NLD", "ECU", "PAK", "ARG"] },
    ],
  },
  {
    categories: [
      { difficulty: "yellow", title: "No currency of their own", members: ["PAN", "ECU", "SLV", "MCO"] },
      { difficulty: "green", title: "Currency splits into 1,000 subunits", members: ["BHR", "KWT", "LBY", "JOR"] },
      { difficulty: "blue", title: "World's top exporter of this crop", members: ["BRA", "CIV", "VNM", "BGD"] },
      { difficulty: "purple", title: "Has more than one capital city", members: ["BOL", "ZAF", "LKA", "SWZ"] },
    ],
  },
  {
    categories: [
      { difficulty: "yellow", title: "Exactly two official languages", members: ["CAN", "PRY", "IRL", "FIN"] },
      { difficulty: "green", title: "Named after a real person", members: ["COL", "BOL", "PHL", "SAU"] },
      { difficulty: "blue", title: "Portuguese is official here", members: ["AGO", "MOZ", "BRA", "PRT"] },
      { difficulty: "purple", title: "Switched which side of the road", members: ["SWE", "NGA", "MMR", "WSM"] },
    ],
  },
  {
    categories: [
      { difficulty: "yellow", title: "Shares part of the Amazon rainforest", members: ["BRA", "PER", "COL", "ECU"] },
      { difficulty: "green", title: "Shares part of the Sahara desert", members: ["DZA", "LBY", "MLI", "TCD"] },
      { difficulty: "blue", title: "Highest point is a volcano", members: ["TZA", "MEX", "CHL", "JPN"] },
      { difficulty: "purple", title: "Home to a \"world's largest\" natural feature", members: ["BOL", "RUS", "AUS", "CAN"] },
    ],
  },
  {
    categories: [
      { difficulty: "yellow", title: "Among the first to grant women's suffrage", members: ["NZL", "FIN", "NOR", "DNK"] },
      { difficulty: "green", title: "Buddhist-majority population", members: ["THA", "MMR", "KHM", "BTN"] },
      { difficulty: "blue", title: "Gained independence in the 1960s", members: ["NGA", "SEN", "KEN", "ZMB"] },
      { difficulty: "purple", title: "Has no standing military", members: ["CRI", "ISL", "PAN", "LIE"] },
    ],
  },
  {
    categories: [
      { difficulty: "yellow", title: "A top global producer of this crop", members: ["IDN", "IND", "TUR", "PER"] },
      { difficulty: "green", title: "Among the world's leading tea producers", members: ["CHN", "KEN", "LKA", "VNM"] },
      { difficulty: "blue", title: "Among the world's top wine producers", members: ["FRA", "ITA", "ESP", "CHL"] },
      { difficulty: "purple", title: "A major olive oil producer", members: ["GRC", "TUN", "MAR", "PRT"] },
    ],
  },
];
