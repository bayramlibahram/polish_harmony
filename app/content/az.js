const courses = [
  {
    name: "Sıfırdan polyak dili",
    description: "İlk sözlərdən gündəlik söhbətlərə qədər addım-addım irəlilə.",
    topics: [
      "Əlifba, səslər və düzgün tələffüz",
      "Özünü təqdim etmək və sual vermək",
      "Mağazada, kafedə və nəqliyyatda dialoqlar",
    ],
  },
  {
    name: "B1 və TELC hazırlığı",
    description: "İmtahan formatı ilə tanış ol, nümunə tapşırıqlarla məşq et.",
    topics: [
      "Oxuyub-anlama və dinləmə tapşırıqları",
      "Məktub və qısa mətn yazmaq",
      "Şifahi imtahan üçün mövzu üzrə danışmaq",
    ],
  },
  {
    name: "Danışıq klubu",
    description:
      "Ödənişsiz görüşlərdə gündəlik mövzuları polyak dilində müzakirə et.",
    topics: [
      "Yeni insanlarla tanışlıq",
      "Fikir bildirmək və suallara cavab vermək",
      "Öyrəndiyin ifadələri söhbətdə işlətmək",
    ],
  },
];
const questions = [
  [
    "Polyak dilini bilmədən başlaya bilərəm?",
    "Bəli. Sıfırdan polyak dili dərslərində ilk səslərdən və sadə ifadələrdən başlayırıq.",
  ],
  [
    "Danışıq klubuna necə qoşulum?",
    "İştirak ödənişsizdir. Növbəti görüşün vaxtını öyrənmək və qoşulmaq üçün Instagram-da bizə “Danışıq klubu” yaz.",
  ],
  [
    "B1 və ya TELC imtahanına hazırlaşmaq üçün nə etməliyəm?",
    "Hansı imtahana hazırlaşdığını, hazırkı səviyyəni və planlaşdırdığın imtahan tarixini bizə yaz. Birlikdə uyğun hazırlıq proqramını seçək.",
  ],
  [
    "Dərslərin qiyməti və cədvəli necədir?",
    "Maraqlandığın proqramı seç və Instagram-da bizə yaz. Dərs saatları və qiymətlərlə bağlı aktual məlumatı sənə göndərək.",
  ],
];
export default {
  teachers: "Müəllimlərimiz",
  role: "Polyak dili müəllimi",
  ask: "Dərslər haqqında soruş",
  teacherMessage:
    "Salam! {name} müəllimənin dərsləri haqqında məlumat almaq istəyirəm.",
  group: "WhatsApp qrupu",

  courses,
  questions,
  nav: [
    "Ana səhifə",
    "Dərslər",
    "Haqqımızda",
    "Tez-tez verilən suallar",
    "Əlaqə",
  ],
  title: "Polyak dili dərsləri",
  hero: ["Polyak dilində", "rahat danış."],
  intro:
    "Sıfırdan başla, B1 və TELC imtahanlarına hazırlaş və ödənişsiz danışıq klubunda məşq et.",
  city: "Varşavanın köhnə şəhərində qırmızı-sarı tramvay",
  join: "Dərsə yazıl",
  browse: "Dərslərə bax",
  heading: "Dərslərimiz",
  about: [
    "Polish Harmony-də azərbaycandilli tələbələrə polyak dilini öyrədirik. Məqsədimiz Polşada gündəlik ünsiyyəti sənin üçün asanlaşdırmaqdır.",
    "Dərsdə öyrəndiyin ifadələri danışıq klubunda sınaya bilərsən. İmtahan verməyi planlaşdırırsansa, B1 və TELC hazırlığından başla.",
  ],
  topics: "Nələri məşq edəcəyik?",
  language: "Dil seç",
  menu: "Menyu",
  close: "Bağla",
  contact:
    "Dərs seçimi, qiymətlər və ya növbəti klub görüşü ilə bağlı sualın var? Instagram-da bizə yaz.",
  guide:
    "Mesajı istədiyin kimi dəyiş, kopyala və Instagram-da @polish.harmony hesabına göndər.",
  message:
    "Salam! Polyak dili dərslərinə yazılmaq istəyirəm. Uyğun proqramı seçməyə kömək edə bilərsiniz?",
  specific:
    "Salam! “{course}” proqramına qoşulmaq istəyirəm. Ətraflı məlumat verə bilərsiniz?",
  label: "Mesajın",
  copy: "Mesajı kopyala",
  copied: "Kopyalandı",
  manual: "Mətni seçib kopyala",
  write: "Instagram-da yaz",
};
