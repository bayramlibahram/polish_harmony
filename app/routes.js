export const languages = {
  az: "Azərbaycan dili",
  en: "English",
  ru: "Русский",
  tr: "Türkçe",
  pl: "Polski",
};
const paths = {
  az: [
    "",
    "dersler",
    "haqqimizda",
    "suallar",
    "elaqe",
    "sifirdan",
    "b1-telc",
    "danisiq-klubu",
    "muellimler",
  ],
  en: [
    "",
    "courses",
    "about",
    "faq",
    "contact",
    "beginners",
    "b1-telc",
    "conversation-club",
    "teachers",
  ],
  ru: [
    "",
    "kursy",
    "o-nas",
    "voprosy",
    "kontakty",
    "s-nulya",
    "b1-telc",
    "klub",
    "prepodavateli",
  ],
  tr: [
    "",
    "dersler",
    "hakkimizda",
    "sorular",
    "iletisim",
    "sifirdan",
    "b1-telc",
    "konusma-kulubu",
    "ogretmenler",
  ],
  pl: [
    "",
    "kursy",
    "o-nas",
    "pytania",
    "kontakt",
    "od-podstaw",
    "b1-telc",
    "klub",
    "nauczyciele",
  ],
};
export function routes(lang) {
  const values = paths[lang];
  return values
    .map((slug, i) =>
      [lang, i >= 5 && i < 8 ? values[1] : "", slug].filter(Boolean).join("/"),
    )
    .map((path) => "/" + path);
}
