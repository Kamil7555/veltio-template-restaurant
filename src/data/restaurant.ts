import type { RestaurantData } from "@/types/restaurant";

export const restaurant: RestaurantData = {
  name: "Bistro U Zvonu",
  tagline: "Moderní česká kuchyně",
  siteUrl: "https://restaurace.veltio.cz",

  heroImage: {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2400&q=80",
    alt: "Interiér Bistra U Zvonu",
    width: 2400,
    height: 1600,
  },
  heroSubtitle: "Sezónní ingredience · Česká tradice · Moderní pojetí",

  about: {
    story:
      "Bistro U Zvonu vzniklo z lásky k české kuchyni a touhy představit ji v moderním světle. Od prvního dne se držíme jednoduchého pravidla — vaříme jen z toho nejlepšího, co nám sezóna nabídne.\n\nSpolupracujeme s lokálními farmáři a dodavateli z okolí Prahy. Každý týden přijímáme čerstvé suroviny, které inspirují naše sezónní menu. Věříme, že skvělé jídlo začíná skvělými ingrediencemi.\n\nNaše bistro je místem, kde se potkává tradice s inovací. Klasické české recepty přetváříme s respektem k jejich kořenům, ale s odvahou přidat něco nového.",
    image: {
      src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200&q=80",
      alt: "Interiér restaurace",
      width: 1200,
      height: 800,
    },
    chef: {
      name: "Tomáš Novák",
      title: "Šéfkuchař & zakladatel",
      bio: "Po 10 letech v michelinských restauracích po celé Evropě se Tomáš vrátil domů s jasnou vizí — povýšit českou kuchyni na mezinárodní úroveň, aniž by ztratila svou duši.",
      image: {
        src: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80",
        alt: "Šéfkuchař Tomáš Novák",
        width: 800,
        height: 1000,
      },
    },
    stats: [
      { value: "8", label: "let tradice" },
      { value: "50 000+", label: "spokojených hostů" },
      { value: "100%", label: "lokální ingredience" },
    ],
  },

  menu: [
    {
      title: "Předkrmy",
      items: [
        {
          name: "Tatarský biftek",
          description: "Hovězí svíčková, křepelčí vejce, topinky z kváskového chleba",
          price: "289 Kč",
          featured: true,
        },
        {
          name: "Pečená řepa s kozím sýrem",
          description: "Kozí sýr, vlašské ořechy, medový dresink, rukola",
          price: "189 Kč",
          tags: ["vegetarian"],
        },
        {
          name: "Kulajda",
          description: "Bramborová polévka s koprem a zastřeným vejcem",
          price: "129 Kč",
          tags: ["gluten-free"],
        },
        {
          name: "Telecí carpaccio",
          description: "Tenké plátky telecího, kapary, parmazán, citronový olej",
          price: "259 Kč",
          tags: ["gluten-free"],
        },
      ],
    },
    {
      title: "Hlavní chody",
      items: [
        {
          name: "Svíčková na smetaně",
          description: "Hovězí svíčková, domácí houskový knedlík, brusinky, šlehačka",
          price: "349 Kč",
          featured: true,
        },
        {
          name: "Konfitovaná kachna",
          description: "Kachní stehno, červené zelí, bramborový knedlík",
          price: "389 Kč",
        },
        {
          name: "Pstruh na másle",
          description: "Čerstvý pstruh, mandlové máslo, petrželové brambory",
          price: "329 Kč",
          tags: ["gluten-free"],
        },
        {
          name: "Houbový risotto",
          description: "Směs lesních hub, parmazán, čerstvý tymián",
          price: "279 Kč",
          tags: ["vegetarian", "gluten-free"],
        },
        {
          name: "Vepřová líčka",
          description: "Pomalu pečená líčka, bramborové pyré, glazovaná mrkev",
          price: "359 Kč",
        },
      ],
    },
    {
      title: "Dezerty",
      items: [
        {
          name: "Medovník",
          description: "Domácí medový dort s karamelovou polevou",
          price: "149 Kč",
          featured: true,
        },
        {
          name: "Tvarohové knedlíky",
          description: "S čerstvými jahodami, máslem a cukrem",
          price: "169 Kč",
        },
        {
          name: "Čokoládový fondant",
          description: "Tekuté čokoládové srdce, vanilková zmrzlina",
          price: "179 Kč",
        },
      ],
    },
    {
      title: "Nápoje",
      items: [
        {
          name: "Pilsner Urquell",
          description: "Točený, 0.5l",
          price: "69 Kč",
        },
        {
          name: "Domácí limonáda",
          description: "Bezinková / Zázvorová / Citronová",
          price: "79 Kč",
        },
        {
          name: "Espresso",
          description: "100% arabica z české pražírny",
          price: "59 Kč",
        },
        {
          name: "Moravské víno",
          description: "Výběr z naší vinné karty — bílé i červené",
          price: "od 89 Kč",
        },
      ],
    },
  ],

  gallery: [
    {
      src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80",
      alt: "Tatarský biftek",
      width: 1200,
      height: 800,
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
      alt: "Hlavní chod s omáčkou",
      width: 1200,
      height: 800,
    },
    {
      src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&q=80",
      alt: "Jídlo na talíři",
      width: 1200,
      height: 800,
    },
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
      alt: "Interiér restaurace",
      width: 1200,
      height: 800,
    },
    {
      src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=1200&q=80",
      alt: "Čerstvý salát",
      width: 1200,
      height: 800,
    },
    {
      src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1200&q=80",
      alt: "Pečivo a máslo",
      width: 1200,
      height: 800,
    },
    {
      src: "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1200&q=80",
      alt: "Příprava jídla v kuchyni",
      width: 1200,
      height: 800,
    },
    {
      src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80",
      alt: "Pizza z pece",
      width: 1200,
      height: 800,
    },
    {
      src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200&q=80",
      alt: "Zeleninový talíř",
      width: 1200,
      height: 800,
    },
  ],

  hours: [
    { day: "Pondělí", hours: "11:00 – 22:00" },
    { day: "Úterý", hours: "11:00 – 22:00" },
    { day: "Středa", hours: "11:00 – 22:00" },
    { day: "Čtvrtek", hours: "11:00 – 22:00" },
    { day: "Pátek", hours: "11:00 – 23:00" },
    { day: "Sobota", hours: "12:00 – 23:00" },
    { day: "Neděle", hours: "12:00 – 21:00" },
  ],

  reviews: [
    {
      quote: "Nejlepší svíčková v Praze. Moderní pojetí tradiční kuchyně, které vás nadchne. Skvělá atmosféra a milý personál.",
      name: "Markéta K.",
      rating: 5,
      date: "Únor 2026",
      source: "Google",
    },
    {
      quote: "Konečně restaurace, kde se nebojí české klasiky a zároveň přináší něco nového. Tatarák byl dokonalý, kachna výborná.",
      name: "Pavel D.",
      rating: 5,
      date: "Leden 2026",
      source: "Google",
    },
    {
      quote: "Úžasný zážitek od začátku do konce. Medovník jako od babičky, ale v luxusním provedení. Určitě se vrátíme!",
      name: "Lucie S.",
      rating: 5,
      date: "Březen 2026",
      source: "Google",
    },
  ],

  contact: {
    address: {
      street: "Zvonařská 12",
      city: "Praha 2 – Vinohrady",
      zip: "120 00",
    },
    phone: "+420 222 333 444",
    email: "info@bistrouzvonu.cz",
    socials: {
      instagram: "https://instagram.com/bistrouzvonu",
      facebook: "https://facebook.com/bistrouzvonu",
    },
    mapUrl: "https://maps.google.com/?q=50.0755,14.4378",
  },

  reservation: {
    enabled: true,
    method: "phone",
    note: "Pro skupiny nad 8 osob prosíme o rezervaci alespoň 2 dny předem.",
  },

  seo: {
    title: "Bistro U Zvonu | Moderní česká kuchyně Praha",
    description:
      "Moderní česká kuchyně v srdci Prahy 2. Sezónní menu, lokální ingredience, útulná atmosféra. Rezervujte si stůl.",
    keywords: [
      "restaurace Praha",
      "česká kuchyně",
      "bistro Praha 2",
      "moderní česká kuchyně",
      "svíčková Praha",
      "restaurace Vinohrady",
    ],
  },
};
