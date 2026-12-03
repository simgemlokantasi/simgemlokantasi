/**
 * Simgem Lokantası - Günlük & Aylık Menü Verileri
 */

window.SIMGEM_DATA = {
  business: {
    name: "Simgem Lokantası",
    brandFull: "Simgem Gıda Lokanta",
    phoneDisplay: "(0212) 510 52 55",
    phoneHref: "tel:+902125105255",
    address: "Seyitnizam, Demirciler Sitesi 6. Cd., 34015 Zeytinburnu/İstanbul",
    mapsUrl:
      "https://www.google.com/maps/place//data=!4m2!3m1!1s0x14cabb0f1c262d95:0x5c5ade3dcce99",
    hours: [
      { dayIndex: 1, day: "Pazartesi", open: "07:00", close: "16:30", closed: false },
      { dayIndex: 2, day: "Salı", open: "07:00", close: "16:30", closed: false },
      { dayIndex: 3, day: "Çarşamba", open: "07:00", close: "16:30", closed: false },
      { dayIndex: 4, day: "Perşembe", open: "07:00", close: "16:30", closed: false },
      { dayIndex: 5, day: "Cuma", open: "07:00", close: "16:30", closed: false },
      { dayIndex: 6, day: "Cumartesi", open: "07:00", close: "16:30", closed: false },
      { dayIndex: 0, day: "Pazar", open: null, close: null, closed: true }
    ]
  },

  // Aktif Ay Bilgisi (Aylık güncelleme için yıl ve ay buradan düzenlenir)
  activeMonth: {
    year: 2026,
    month: 12, // 1 = Ocak, 12 = Aralık
    monthName: "Aralık",
    monthShort: "Ara"
  },

  // Sabah 07:00'den itibaren sunulan 4 çeşit taze çorba
  morningSoups: [
    "Süzme Mercimek Çorbası",
    "Klasik Ezogelin Çorbası",
    "Köy Tarhana Çorbası",
    "Yayla Çorbası"
  ],

  // Günlük Menü Çeşitleri
  dailyDishes: [
    {
      id: "mercimek-corbasi",
      name: "Süzme Mercimek Çorbası",
      category: "corba",
      categoryLabel: "Sabah Çorbası",
      description:
        "Sabah 07:00'den itibaren taze servis edilen 4 çorba çeşidimizden biri; tereyağlı sos ve limon ile.",
      image: "assets/images/corba-sample.svg",
      tags: ["Sabah 4 Çeşit Çorba", "Vejetaryen"],
      kcal: "~185 kcal"
    },
    {
      id: "ezogelin-corbasi",
      name: "Klasik Ezogelin Çorbası",
      category: "corba",
      categoryLabel: "Sabah Çorbası",
      description:
        "Kuru nane, bulgur ve kırmızı mercimeğin geleneksel lokanta usulü sıcak uyumu.",
      image: "assets/images/corba-sample.svg",
      tags: ["Sabah 4 Çeşit Çorba", "Vejetaryen"],
      kcal: "~195 kcal"
    },
    {
      id: "tarhana-corbasi",
      name: "Ev Usulü Tarhana Çorbası",
      category: "corba",
      categoryLabel: "Sabah Çorbası",
      description:
        "Sabah servisinde sıcacık sunulan, fermente köy tarhanası ile hazırlanmış klasik lezzet.",
      image: "assets/images/corba-sample.svg",
      tags: ["Sabah 4 Çeşit Çorba"],
      kcal: "~175 kcal"
    },
    {
      id: "yayla-corbasi",
      name: "Naneli Yayla Çorbası",
      category: "corba",
      categoryLabel: "Sabah Çorbası",
      description:
        "Süzme yoğurt, pirinç ve kızgın tereyağlı kuru nane sosuyla hafif ve besleyici.",
      image: "assets/images/corba-sample.svg",
      tags: ["Sabah 4 Çeşit Çorba", "Vejetaryen"],
      kcal: "~170 kcal"
    },
    {
      id: "tas-kebabi",
      name: "Lokanta Usulü Tas Kebabı",
      category: "ana-yemek",
      categoryLabel: "Ana Yemek",
      description:
        "Lokum kıvamında dana kuşbaşı, patates, havuç ve özel domates sosuyla ağır ateşte pişirilir.",
      image: "assets/images/anayemek-sample.svg",
      tags: ["Şefin Önerisi", "Yüksek Protein"],
      kcal: "~440 kcal"
    },
    {
      id: "izmir-kofte",
      name: "Fırın İzmir Köfte",
      category: "ana-yemek",
      categoryLabel: "Ana Yemek",
      description:
        "El yapımı dana köfte, elma dilim patates ve biberlerle fırında nar gibi kızartılır.",
      image: "assets/images/anayemek-sample.svg",
      tags: ["Çok Tercih Edilen"],
      kcal: "~460 kcal"
    },
    {
      id: "tavuk-sote",
      name: "Sebzeli Tavuk Sote",
      category: "ana-yemek",
      categoryLabel: "Ana Yemek",
      description:
        "Tavuk göğsü ve but karışımı; renkli kapya biber, yeşil biber ve kekik aromasıyla.",
      image: "assets/images/hero-tabldot.svg",
      tags: ["Hafif Öğün"],
      kcal: "~350 kcal"
    },
    {
      id: "kuru-fasulye",
      name: "Etli Kuru Fasulye",
      category: "ana-yemek",
      categoryLabel: "Ana Yemek",
      description:
        "İspir usulü özenle seçilmiş fasulye, dana eti ve geleneksel salça sosuyla.",
      image: "assets/images/anayemek-sample.svg",
      tags: ["Klasik Lezzet"],
      kcal: "~410 kcal"
    },
    {
      id: "tereyagli-pilav",
      name: "Şehriyeli Tereyağlı Pirinç Pilavı",
      category: "yardimci",
      categoryLabel: "Yardımcı Yemek",
      description:
        "Tane tane baldo pirinç, arpa şehriye ve gerçek tereyağı ile hazırlanır.",
      image: "assets/images/hero-tabldot.svg",
      tags: ["Tabldot Tamamlayıcı"],
      kcal: "~270 kcal"
    },
    {
      id: "bulgur-pilavi",
      name: "Domatesli Meyhane Bulgur Pilavı",
      category: "yardimci",
      categoryLabel: "Yardımcı Yemek",
      description:
        "İri bulgur, taze domates, yeşil biber ve soğan ile ev usulü pilav.",
      image: "assets/images/hero-tabldot.svg",
      tags: ["Lif Kaynağı", "Vejetaryen"],
      kcal: "~245 kcal"
    },
    {
      id: "mevsim-cacik",
      name: "Naneli Süzme Cacık & Mevsim Salata",
      category: "salata",
      categoryLabel: "Salata & Meze",
      description:
        "Günlük taze salatalık, süzme yoğurt ve kuru nane veya zeytinyağlı mevsim yeşillikleri.",
      image: "assets/images/hero-tabldot.svg",
      tags: ["Ferahlatıcı", "Vejetaryen"],
      kcal: "~120 kcal"
    },
    {
      id: "firin-sutlac",
      name: "Fırın Sütlaç",
      category: "tatli",
      categoryLabel: "Tatlı",
      description:
        "Günlük taze sütle hazırlanan, üzeri taş fırında kızartılmış fındıklı klasik sütlaç.",
      image: "assets/images/tatli-sample.svg",
      tags: ["Ev Yapımı", "Şefin Önerisi"],
      kcal: "~260 kcal"
    },
    {
      id: "kemalpasa-tatlisi",
      name: "Şerbetli Kemalpaşa Tatlısı",
      category: "tatli",
      categoryLabel: "Tatlı",
      description:
        "Kıvamında şerbetlenmiş, isteğe göre hindistan cevizi veya ceviz ile servis edilir.",
      image: "assets/images/tatli-sample.svg",
      tags: ["Geleneksel"],
      kcal: "~290 kcal"
    }
  ],

  // Aylık Tabldot Menü Takvimi (Ayın Günlerine Göre Güncellenir - Pazar Günleri Kapalı)
  monthlyMenu: [
    { day: 1, weekday: "Salı", week: 1, soup: "Mercimek / Ezogelin / Tarhana / Yayla", side: "Tereyağlı Pirinç Pilavı", main: "Orman Kebabı", extra: "Mevsim Cacık" },
    { day: 2, weekday: "Çarşamba", week: 1, soup: "Ezogelin / Mercimek / Domates / Yayla", side: "Meyhane Bulgur Pilavı", main: "Fırın İzmir Köfte", extra: "Çoban Salata" },
    { day: 3, weekday: "Perşembe", week: 1, soup: "Yayla / Mercimek / Tarhana / Ezogelin", side: "Şehriyeli Pirinç Pilavı", main: "Tas Kebabı", extra: "Fırın Sütlaç" },
    { day: 4, weekday: "Cuma", week: 1, soup: "Tarhana / Mercimek / Ezogelin / Yayla", side: "Tereyağlı Pirinç Pilavı", main: "Etli Kuru Fasulye", extra: "Karışık Turşu & Ayran" },
    { day: 5, weekday: "Cumartesi", week: 1, soup: "Domates / Mercimek / Ezogelin / Tarhana", side: "Soslu Spagetti", main: "Sebzeli Tavuk Sote", extra: "Mevsim Salata" },
    { day: 6, weekday: "Pazar", week: 1, closed: true },

    { day: 7, weekday: "Pazartesi", week: 2, soup: "Süzme Mercimek / Ezogelin / Tarhana / Yayla", side: "Şehriyeli Pirinç Pilavı", main: "Karnıyarık", extra: "Süzme Cacık" },
    { day: 8, weekday: "Salı", week: 2, soup: "Şehriye / Mercimek / Ezogelin / Tarhana", side: "Patates Püresi / Bulgur", main: "Hasanpaşa Köfte", extra: "Mevsim Salata" },
    { day: 9, weekday: "Çarşamba", week: 2, soup: "Yayla / Mercimek / Ezogelin / Domates", side: "İç Pilav / Şehriye", main: "Piliç Topkapı", extra: "Ayran" },
    { day: 10, weekday: "Perşembe", week: 2, soup: "Ezogelin / Mercimek / Tarhana / Yayla", side: "Tereyağlı Pirinç Pilavı", main: "Etli Nohut Yemeği", extra: "Şekerpare" },
    { day: 11, weekday: "Cuma", week: 2, soup: "Mercimek / Ezogelin / Tarhana / İşkembe", side: "Şehriyeli Pirinç Pilavı", main: "Dana Kavurma", extra: "Mevsim Cacık" },
    { day: 12, weekday: "Cumartesi", week: 2, soup: "Kremalı Mantar / Mercimek / Ezogelin / Yayla", side: "Fırın Patates & Pilav", main: "Fırın Tavuk Baget", extra: "Çoban Salata" },
    { day: 13, weekday: "Pazar", week: 2, closed: true },

    { day: 14, weekday: "Pazartesi", week: 3, soup: "Domates / Mercimek / Ezogelin / Tarhana", side: "Tereyağlı Makarna", main: "Kadınbudu Köfte", extra: "Yoğurt" },
    { day: 15, weekday: "Salı", week: 3, soup: "Mercimek / Ezogelin / Yayla / Tarhana", side: "Şehriyeli Pirinç Pilavı", main: "Etli Taze Fasulye", extra: "Mevsim Cacık" },
    { day: 16, weekday: "Çarşamba", week: 3, soup: "Yayla / Mercimek / Ezogelin / Domates", side: "Tereyağlı Pirinç Pilavı", main: "Mantarlı Tavuk Sote", extra: "Mevsim Salata" },
    { day: 17, weekday: "Perşembe", week: 3, soup: "Ezogelin / Mercimek / Tarhana / Yayla", side: "Meyhane Bulgur Pilavı", main: "Patlıcan Musakka", extra: "İrmik Helvası" },
    { day: 18, weekday: "Cuma", week: 3, soup: "Mercimek / Ezogelin / Tarhana / İşkembe", side: "Tereyağlı Pirinç Pilavı", main: "Et Sote", extra: "Ayran" },
    { day: 19, weekday: "Cumartesi", week: 3, soup: "Şehriye / Mercimek / Ezogelin / Yayla", side: "Piyaz / Pirinç Pilavı", main: "Izgara Köfte", extra: "Kemalpaşa Tatlısı" },
    { day: 20, weekday: "Pazar", week: 3, closed: true },

    { day: 21, weekday: "Pazartesi", week: 4, soup: "Tarhana / Mercimek / Ezogelin / Yayla", side: "Tereyağlı Pirinç Pilavı", main: "Etli Kuru Fasulye", extra: "Turşu & Ayran" },
    { day: 22, weekday: "Salı", week: 4, soup: "Mercimek / Ezogelin / Domates / Yayla", side: "Tereyağlı Makarna", main: "Tavuk Şinitzel", extra: "Mevsim Salata" },
    { day: 23, weekday: "Çarşamba", week: 4, soup: "Ezogelin / Mercimek / Tarhana / Yayla", side: "Şehriyeli Pirinç Pilavı", main: "İslim Kebabı", extra: "Mevsim Cacık" },
    { day: 24, weekday: "Perşembe", week: 4, soup: "Yayla / Mercimek / Ezogelin / Tarhana", side: "Tereyağlı Erişte", main: "Ekşili Sulu Köfte", extra: "Revani Tatlısı" },
    { day: 25, weekday: "Cuma", week: 4, soup: "Domates / Mercimek / Ezogelin / Tarhana", side: "Pirinç Pilavı", main: "Tas Kebabı", extra: "Çoban Salata" },
    { day: 26, weekday: "Cumartesi", week: 4, soup: "Mercimek / Ezogelin / Yayla / Tarhana", side: "Meyhane Bulgur Pilavı", main: "Fırın Piliç Pirzola", extra: "Ayran" },
    { day: 27, weekday: "Pazar", week: 4, closed: true },

    { day: 28, weekday: "Pazartesi", week: 4, soup: "Ezogelin / Mercimek / Tarhana / Yayla", side: "Pirinç Pilavı", main: "Etli Türlü Güveç", extra: "Süzme Yoğurt" },
    { day: 29, weekday: "Salı", week: 4, soup: "Mercimek / Ezogelin / Domates / Yayla", side: "Tereyağlı Makarna", main: "Soslu Tavuk Sote", extra: "Mevsim Salata" },
    { day: 30, weekday: "Çarşamba", week: 4, soup: "Tarhana / Mercimek / Ezogelin / Yayla", side: "Bulgur Pilavı", main: "Fırın İzmir Köfte", extra: "Kemalpaşa Tatlısı" },
    { day: 31, weekday: "Perşembe", week: 4, soup: "Yayla / Mercimek / Ezogelin / Tarhana", side: "Şehriyeli Pirinç Pilavı", main: "Hünkar Beğendi", extra: "Mevsim Cacık" }
  ]
};
