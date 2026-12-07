// Daily crossword boards. Each board mixes clues from five original
// themes (capitals, international organizations, currencies, political
// geography, countries & trivia) into a single interlocking grid, so a
// day's puzzle touches a bit of everything instead of one topic.
// Generated via a word-placement script; verified fully connected and
// letter-consistent before being committed here.

export const CROSSWORD_PUZZLES = [
  {
    title: "Capitals, Blocs & Borders I",
    width: 13,
    height: 10,
    words: [
      { n: 1, dir: "D", row: 0, col: 0, answer: "MERCOSUR", clue: "South American trade bloc" },
      { n: 2, dir: "D", row: 0, col: 10, answer: "MADRID", clue: "Capital of Spain" },
      { n: 3, dir: "D", row: 1, col: 2, answer: "BERLIN", clue: "Capital of Germany" },
      { n: 4, dir: "D", row: 1, col: 5, answer: "RUPEE", clue: "Currency of India" },
      { n: 5, dir: "A", row: 3, col: 4, answer: "OPEC", clue: "Organization of Petroleum Exporting Countries" },
      { n: 6, dir: "D", row: 3, col: 12, answer: "DOLLAR", clue: "Currency of the United States" },
      { n: 7, dir: "D", row: 4, col: 8, answer: "CANADA", clue: "World's second-largest country" },
      { n: 8, dir: "A", row: 5, col: 0, answer: "SWITZERLAND", clue: "Neutral European country famous for banking" },
      { n: 9, dir: "A", row: 7, col: 7, answer: "PANAMA", clue: "Country with a key interoceanic canal" },
      { n: 10, dir: "A", row: 9, col: 3, answer: "HIMALAYAS", clue: "World's highest mountain range" },
    ],
  },
  {
    title: "Capitals, Blocs & Borders II",
    width: 12,
    height: 8,
    words: [
      { n: 1, dir: "D", row: 0, col: 4, answer: "CAIRO", clue: "Capital of Egypt" },
      { n: 2, dir: "D", row: 0, col: 11, answer: "RUSSIA", clue: "World's largest country by area" },
      { n: 3, dir: "A", row: 1, col: 3, answer: "SAHARA", clue: "Africa's largest desert" },
      { n: 4, dir: "D", row: 1, col: 7, answer: "RUBLE", clue: "Currency of Russia" },
      { n: 5, dir: "D", row: 3, col: 2, answer: "INDIA", clue: "World's most populous country" },
      { n: 6, dir: "A", row: 3, col: 7, answer: "BRICS", clue: "Bloc of emerging economies (Brazil, Russia, India...)" },
      { n: 7, dir: "D", row: 3, col: 9, answer: "IMF", clue: "International Monetary Fund (abbr.)" },
      { n: 8, dir: "A", row: 4, col: 0, answer: "LONDON", clue: "Capital of the United Kingdom" },
      { n: 9, dir: "D", row: 4, col: 5, answer: "NILE", clue: "Africa's longest river" },
      { n: 10, dir: "A", row: 7, col: 5, answer: "EURO", clue: "Currency of the European Union" },
    ],
  },
  {
    title: "Capitals, Blocs & Borders III",
    width: 10,
    height: 12,
    words: [
      { n: 1, dir: "D", row: 0, col: 3, answer: "VATICAN", clue: "World's smallest country" },
      { n: 2, dir: "A", row: 1, col: 0, answer: "LIMA", clue: "Capital of Peru" },
      { n: 3, dir: "D", row: 2, col: 5, answer: "YEN", clue: "Currency of Japan" },
      { n: 4, dir: "A", row: 3, col: 1, answer: "UNICEF", clue: "UN fund dedicated to children" },
      { n: 4, dir: "D", row: 3, col: 1, answer: "UNESCO", clue: "UN body for education, science and culture" },
      { n: 5, dir: "D", row: 3, col: 8, answer: "EVEREST", clue: "World's highest mountain" },
      { n: 6, dir: "A", row: 6, col: 1, answer: "SINGAPORE", clue: "City-state in Southeast Asia" },
      { n: 7, dir: "D", row: 6, col: 6, answer: "PARIS", clue: "Capital of France" },
      { n: 8, dir: "A", row: 8, col: 0, answer: "BOSPHORUS", clue: "Strait dividing Istanbul between two continents" },
      { n: 9, dir: "D", row: 8, col: 3, answer: "PESO", clue: "Currency of Mexico and Argentina" },
    ],
  },
  {
    title: "Capitals, Blocs & Borders IV",
    width: 14,
    height: 6,
    words: [
      { n: 1, dir: "D", row: 0, col: 2, answer: "ANDES", clue: "World's longest mountain range" },
      { n: 2, dir: "A", row: 0, col: 8, answer: "AMAZON", clue: "World's largest river by volume" },
      { n: 3, dir: "D", row: 0, col: 9, answer: "MONACO", clue: "Microstate on the French Riviera" },
      { n: 4, dir: "A", row: 1, col: 0, answer: "WON", clue: "Currency of South Korea" },
      { n: 4, dir: "D", row: 1, col: 0, answer: "WHO", clue: "World Health Organization (abbr.)" },
      { n: 5, dir: "D", row: 1, col: 6, answer: "REAL", clue: "Currency of Brazil" },
      { n: 6, dir: "A", row: 2, col: 4, answer: "ICELAND", clue: "Nordic country with no standing army" },
      { n: 7, dir: "D", row: 2, col: 12, answer: "NATO", clue: "North Atlantic military alliance (abbr.)" },
      { n: 8, dir: "A", row: 4, col: 2, answer: "SEOUL", clue: "Capital of South Korea" },
      { n: 9, dir: "A", row: 5, col: 8, answer: "TOKYO", clue: "Capital of Japan" },
    ],
  },
  {
    title: "Capitals, Blocs & Borders V",
    width: 10,
    height: 9,
    words: [
      { n: 1, dir: "A", row: 0, col: 5, answer: "YUAN", clue: "Currency of China" },
      { n: 2, dir: "D", row: 0, col: 7, answer: "AUSTRALIA", clue: "Country that is also a continent" },
      { n: 3, dir: "D", row: 1, col: 3, answer: "INTERPOL", clue: "International police cooperation organization" },
      { n: 4, dir: "D", row: 1, col: 9, answer: "ROME", clue: "Capital of Italy" },
      { n: 5, dir: "A", row: 2, col: 0, answer: "POUND", clue: "Currency of the United Kingdom" },
      { n: 6, dir: "A", row: 2, col: 2, answer: "UN", clue: "United Nations (abbr.)" },
      { n: 7, dir: "A", row: 2, col: 6, answer: "OSLO", clue: "Capital of Norway" },
      { n: 8, dir: "A", row: 5, col: 0, answer: "GIBRALTAR", clue: "Strait between Europe and Africa" },
      { n: 9, dir: "A", row: 7, col: 5, answer: "CHINA", clue: "Most populous country in Asia" },
      { n: 10, dir: "A", row: 8, col: 0, answer: "URALS", clue: "Mountains dividing Europe and Asia" },
    ],
  },
];

export const CROSSWORD_CONFETTI_COLORS = [
  "#261993",
  "#dafb5e",
  "#df2780",
  "#78dee4",
  "#f58480",
  "#82c5ff",
  "#ff603b",
  "#e9d20d",
];
