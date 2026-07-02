// movies-data.js - single source of truth for movie information

var MOVIES = [
  {
    id: "lilo-stitch",
    title: "Lilo & Stitch (2025)",
    alt: "Lilo & Stitch",
    image: "images/lilo_and_stitch.jpg",
    description: "نسخة حديثة (live-action) من قصة Lilo و Stitch، من إنتاج ديزني عام 2025.",
    descriptionShort: "نسخة حديثة (live-action) من قصة Lilo و Stitch، من إنتاج ديزني.",
    trailer: "https://www.youtube.com/embed/Qn4vxdLZfC8",
    watchLink: "https://shrinkme.click/5X3U",
    cardLink: "movies.html#lilo-stitch"
  },
  {
    id: "minecraft-movie",
    title: "A Minecraft Movie (2025)",
    alt: "A Minecraft Movie",
    image: "images/minecraft_the_movie.jpg",
    description: "فيلم مغامرة فانتازيا حي مستوحى من لعبة ماينكرافت، بطولة Jason Momoa و Jack Black.",
    descriptionShort: "فيلم مغامرة فانتازيا حي مستوحى من لعبة ماينكرافت، بطولة Jason Momoa و Jack Black.",
    trailer: "https://www.youtube.com/embed/P9s-FBvB2y4",
    watchLink: "https://shrinkme.click/dJpOBCXd",
    cardLink: "movies.html#minecraft-movie"
  },
  {
    id: "mickey-17",
    title: "Mickey 17 (2025)",
    alt: "Mickey 17",
    image: "images/mickey_oneseven_ver17.jpg",
    description: "فيلم خيال علمي كوميدي حول نسخة مستنسخة من ميكي تُرسل في مهمات خطيرة.",
    descriptionShort: "فيلم خيال علمي كوميدي حول نسخة مستنسخة من ميكي تُرسل في مهمات خطيرة.",
    trailer: "https://www.youtube.com/embed/if86N7GVWc0",
    watchLink: "https://shrinkme.click/OlFL",
    cardLink: "movies.html#mickey-17"
  },
  {
    id: "mission-impossible",
    title: "Mission: Impossible – The Final Reckoning (2025)",
    alt: "Mission Impossible",
    image: "images/mission_impossible__the_final_reckoning.jpg",
    description: "أكشن وجواسيس، الجزء الأخير لإيثان هانت، بطولة Tom Cruise.",
    descriptionShort: "فيلم أكشن وجاسوسية من سلسلة Mission: Impossible، بطولة Tom Cruise.",
    trailer: "https://www.youtube.com/embed/fsQgc9pCyDU",
    watchLink: "https://shrinkme.click/8l45",
    cardLink: "movies.html#mission-impossible"
  },
  {
    id: "m3gan-2",
    title: "M3GAN 2.0 (2025)",
    alt: "M3GAN 2.0",
    image: "images/megan_two_point_o_ver2.jpg",
    description: "استمرار قصة الدمية M3GAN مع المزيد من الرعب والتكنولوجيا.",
    descriptionShort: "استمرار قصة الدمية M3GAN في إصدار 2025 مع الكثير من الرعب والتكنولوجيا.",
    trailer: "https://www.youtube.com/embed/IYLHdEzsk1s",
    watchLink: "https://shrinkme.click/UfNWi5",
    cardLink: "movies.html#m3gan-2"
  },
  {
    id: "conjuring",
    title: "The Conjuring: Last Rites (2025)",
    alt: "The Conjuring",
    image: "images/conjuring_last_rites_ver2.jpg",
    description: "جزء جديد من سلسلة Conjuring مع إد ولورين وارن.",
    descriptionShort: "جزء جديد من سلسلة Conjuring مع إد ولورين وارن.",
    trailer: "https://www.youtube.com/embed/LQmsD6FVCYI",
    watchLink: "https://shrinkme.click/fC7g2R",
    cardLink: "movies.html#conjuring"
  },
  {
    id: "snow-white",
    title: "Snow White (2025)",
    alt: "Snow White",
    image: "images/snow_white.jpg",
    description: "إعادة موسيقية خيالية لحكاية سنو وايت من ديزني.",
    descriptionShort: "إعادة موسيقية خيالية لحكاية سنو وايت من ديزني.",
    trailer: "https://www.youtube.com/embed/wsMUQkDTo7o",
    watchLink: "https://shrinkme.click/YOIaIqi",
    cardLink: "movies.html#snow-white"
  },
  {
    id: "jurassic-world",
    title: "Jurassic World Rebirth (2025)",
    alt: "Jurassic World",
    image: "images/jurassic_world_rebirth.jpg",
    description: "مغامرة ديناصورية جديدة من إنتاج Universal.",
    descriptionShort: "مغامرة ديناصورية جديدة من إنتاج Universal.",
    trailer: "https://www.youtube.com/embed/70WijHykl-w",
    watchLink: "https://shrinkme.click/gzIaP",
    cardLink: "movies.html#jurassic-world"
  },
  {
    id: "nezha-2",
    title: "Ne Zha 2 (2025)",
    alt: "Ne Zha 2",
    image: "images/nezha_mo_tong_nao_hai_ver2.jpg",
    description: "فيلم أنيمي صيني مستوحى من الأساطير الصينية.",
    descriptionShort: "فيلم أنيمي صيني مستوحى من الأساطير الصينية.",
    trailer: "https://www.youtube.com/embed/6k_V-1Q3JsY",
    watchLink: "https://shrinkme.click/CbE5y",
    cardLink: "movies.html#nezha-2"
  },
  {
    id: "smashing-machine",
    title: "The Smashing Machine (2025)",
    alt: "The Smashing Machine",
    image: "images/smashing_machine.jpg",
    description: "فيلم مغامرة وإثارة متوقع صدوره في 2025.",
    descriptionShort: "فيلم مغامرة وإثارة متوقع صدوره في 2025.",
    trailer: "https://www.youtube.com/embed/aRpnP3LZ99g",
    watchLink: "https://shrinkme.click/09kigc",
    cardLink: "movies.html#smashing-machine"
  },
  {
    id: "wicked-for-good",
    title: "Wicked: For Good (2025)",
    alt: "Wicked For Good",
    image: "images/wicked_for_good.jpg",
    description: "فيلم موسيقي وفانتازيا لعام 2025.",
    descriptionShort: "فيلم موسيقي وفانتازيا لعام 2025.",
    trailer: "https://www.youtube.com/embed/vt98AlBDI9Y",
    watchLink: "https://shrinkme.click/n5qT",
    cardLink: "movies.html#wicked-for-good"
  }
];
