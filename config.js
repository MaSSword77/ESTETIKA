/* ==========================================================================
   САЛОН КРАСОТЫ «ЭСТЕТИКА» (г. Ковров, пр-т Ленина, 35)
   Все контакты, график, услуги и подтверждённая базовая цена взяты
   из открытых источников. Прайс, фото и наличие редактируются в admin.html.
   ========================================================================== */

const ESTETIKA_CONFIG = {
  id: "estetika-kovrov",
  brand: {
    name: "САЛОН КРАСОТЫ «ЭСТЕТИКА»",
    shortName: "ЭСТЕТИКА",
    tagline: "Ресницы, брови, перманентный макияж и ногтевой сервис в Коврове",
    city: "Ковров",
    workingHours: "Ежедневно 10:00 – 20:00 (по предварительной записи)"
  },
  contacts: {
    phone: "+7 (904) 595-77-23",
    phoneHref: "tel:+79045957723",
    whatsappUrl: "https://wa.me/79045957723",
    vkUrl: "",
    telegramUsername: "",
    email: "",
    address: "г. Ковров, проспект Ленина, 35 (рядом со сквером им. Сергея Никитина)"
  },
  directions: [
    {
      category: "lashes",
      eyebrow: "01 · РЕСНИЦЫ",
      title: "Наращивание и ламинирование ресниц",
      desc: "Наращивание, ламинирование и окрашивание ресниц по предварительной записи.",
      priceFrom: "от 1 700 ₽",
      image: "./assets/images/tools.jpg"
    },
    {
      category: "brows",
      eyebrow: "02 · БРОВИ И ПЕРМАНЕНТ",
      title: "Оформление бровей и перманентный макияж",
      desc: "Коррекция и окрашивание бровей (в том числе хной), а также перманентный макияж.",
      priceFrom: "По запросу",
      image: "./assets/images/interior.jpg"
    },
    {
      category: "nails",
      eyebrow: "03 · НОГТЕВОЙ СЕРВИС",
      title: "Маникюр и уход за ногтями",
      desc: "Маникюр и услуги ногтевого сервиса в спокойной атмосфере студии в центре Коврова.",
      priceFrom: "По запросу",
      image: "./assets/images/manicure.jpg"
    }
  ],
  categories: [
    { id: "all", label: "Все услуги" },
    { id: "lashes", label: "Ресницы" },
    { id: "brows", label: "Брови и перманент" },
    { id: "nails", label: "Ногтевой сервис" }
  ],
  menu: [
    {
      id: "lashes-ext",
      category: "lashes",
      name: "Наращивание ресниц",
      weight: "",
      price: 1700,
      priceFrom: true,
      image: "./assets/images/tools.jpg",
      available: true
    },
    {
      id: "lashes-lam",
      category: "lashes",
      name: "Ламинирование ресниц",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/tools.jpg",
      available: true
    },
    {
      id: "lashes-tint",
      category: "lashes",
      name: "Окрашивание ресниц",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/tools.jpg",
      available: true
    },
    {
      id: "brows-shape",
      category: "brows",
      name: "Коррекция и окрашивание бровей",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "brows-henna",
      category: "brows",
      name: "Окрашивание бровей хной",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "brows-pmu",
      category: "brows",
      name: "Перманентный макияж",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/tools.jpg",
      available: true
    },
    {
      id: "nails-manicure",
      category: "nails",
      name: "Маникюр и услуги ногтевого сервиса",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/manicure.jpg",
      available: true
    }
  ],
  owner: {
    pin: "1234",
    telegramBot: {
      token: "",
      chatId: ""
    }
  }
};
