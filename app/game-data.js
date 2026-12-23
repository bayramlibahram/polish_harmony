export const cities = ["Warszawa", "Kraków", "Gdańsk"];
export const vocabulary = [
  "bilet",
  "ulica",
  "pociąg",
  "woda",
  "kawa",
  "mleko",
  "chleb",
  "jabłko",
  "morze",
  "plaża",
  "słońce",
  "książka",
];
export const conversations = [
  ["Ile biletów?", ["Dwa, proszę.", "Jeden, proszę.", "Trzy, proszę."], 1],
  [
    "Kartą czy gotówką?",
    ["Kartą, proszę.", "Gotówką, proszę.", "Nie mam karty."],
    0,
  ],
  ["Proszę, oto bilet.", ["Dobranoc!", "Przepraszam.", "Dziękuję!"], 2],
  ["Co podać?", ["Herbatę.", "Kawę z mlekiem.", "Sok."], 1],
  ["Na miejscu czy na wynos?", ["Na wynos.", "Do domu.", "Na miejscu."], 2],
  [
    "Czy coś jeszcze?",
    ["Poproszę rachunek.", "Jeszcze kawę.", "Kawałek ciasta."],
    0,
  ],
  ["Dokąd chcesz iść?", ["Do domu.", "Na plażę.", "Do kina."], 1],
  [
    "Jak tam dotrzesz?",
    ["Pójdę pieszo.", "Pojadę autobusem.", "Pojadę taksówką."],
    0,
  ],
  ["Miłego dnia!", ["Dzień dobry!", "Jak masz na imię?", "Do widzenia!"], 2],
];
export const sentences = [
  ["Poproszę", "jeden", "bilet", "na", "tramwaj."],
  ["Poproszę", "kawę", "z", "mlekiem."],
  ["Jak", "dojść", "na", "plażę?"],
];
export function dayNumber(date = new Date()) {
  return Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000,
  );
}
export function dailyQuestions(day) {
  const start = day % vocabulary.length;
  return Array.from({ length: 5 }, (_, i) => {
    const correct = (start + i * 7) % vocabulary.length;
    const choices = [
      correct,
      (correct + 1 + (day % 5)) % 12,
      (correct + 6 + i) % 12,
    ];
    const position = (day + i * 2) % 3;
    return {
      correct,
      choices: choices.slice(position).concat(choices.slice(0, position)),
    };
  });
}
export const initial = {
  trip: 0,
  words: 0,
  daily: 0,
  day: null,
  lastDay: null,
  streak: 0,
  points: 0,
};
export function rollDay(save, day) {
  if (save.day === day) return save;
  return {
    ...save,
    daily: 0,
    day,
    streak: save.lastDay === day - 1 ? save.streak : 0,
  };
}
export function award(save, mode, step) {
  if (save[mode] !== step) return save;
  const updated = { ...save, [mode]: step + 1, points: save.points + 10 };
  if (mode === "daily" && step === 4) {
    updated.lastDay = save.day;
    updated.streak = save.lastDay === save.day - 1 ? save.streak + 1 : 1;
  }
  return updated;
}
