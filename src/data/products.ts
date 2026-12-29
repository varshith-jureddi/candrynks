export type FlavorSlug =
  | "sour-apple"
  | "peach-ring"
  | "cotton-candy"
  | "blue-raspberry"
  | "candy-box";

export type PackSize = 12 | 24;
export type OrderType = "single" | "subscription";

export interface NutritionRow {
  label: string;
  amount: string;
  dv?: string;
  indent?: boolean;
  bold?: boolean;
}

export interface Product {
  slug: FlavorSlug;
  name: string;
  shortName: string;
  subtitle: string;
  backdrop: string;
  accent: string;
  accentText: string;
  buttonShadow: string;
  description: string;
  longDescription: string;
  tagline: string;
  badgeText: string;
  canRingText: string;
  images: string[];
  thumbnail: string;
  hoverImage?: string;
  recommendedThumbnail?: string;
  calories: number;
  sugarG: number;
  price12: number;
  price24: number;
  price24Sub: number;
  ingredients: string;
  tastingNotes: string[];
  nutrition: NutritionRow[];
  isVariety?: boolean;
  heroOrder?: number;
  motifs: ("apple" | "peach" | "cotton" | "berry" | "star" | "bubble" | "bolt" | "swirl")[];
  cardIllustrations: {
    topLeftLabel: string;
    iconType: "smile" | "spark" | "leaf" | "heart";
  };
}

export const PRODUCTS: Product[] = [
  {
    slug: "sour-apple",
    name: "Sour Apple",
    shortName: "Sour Apple",
    subtitle: "Crisp Candy Soda",
    backdrop: "#acd084",
    accent: "#195e1c",
    accentText: "#ffffff",
    buttonShadow: "#0e0e0e",
    description:
      "Tart green-apple ring candy meets crisp sparkling soda for a puckery-sweet pop that hits straight like your corner-store favorites.",
    longDescription:
      "We cracked the code on that unmistakable green-apple sour ring zing—bright Granny Smith extract, a snappy citric finish, and real cane sugar fizzed right into a chilled 355ml can. Zero syrupy drag, zero weird aftertaste, just straight-up candy nostalgia.",
    tagline: "Puckery green-apple candy fizz",
    badgeText: "REAL FRUIT • CANDY SODA • ",
    canRingText: "REGULAR SODA LIKE CANDY • SOUR APPLE • 355 ML • ",
    images: [
      "/assets/images/product-sour-apple.jpg",
      "/assets/images/duo-left.jpg",
      "/assets/images/banner-fridge.jpg",
    ],
    thumbnail: "/assets/images/product-sour-apple.jpg",
    hoverImage: "/assets/images/product-sour-apple-v2.png",
    recommendedThumbnail: "/assets/images/product-sour-apple-v2.png",
    calories: 90,
    sugarG: 19,
    price12: 36.99,
    price24: 69.99,
    price24Sub: 62.99,
    ingredients:
      "Carbonated water, organic cane sugar, apple juice concentrate, malic acid, citric acid, natural green apple & candy flavor extracts, spirulina & safflower extract (for color), sea salt.",
    tastingNotes: ["Crisp Granny Smith", "Tart Sugar Ring", "Clean Sparkle"],
    nutrition: [
      { label: "Calories", amount: "90", bold: true },
      { label: "Total Fat", amount: "0g", dv: "0%", bold: true },
      { label: "Sodium", amount: "15mg", dv: "1%", bold: true },
      { label: "Total Carbohydrate", amount: "21g", dv: "8%", bold: true },
      { label: "Dietary Fiber", amount: "0g", dv: "0%", indent: true },
      { label: "Total Sugars", amount: "19g", indent: true },
      { label: "Includes Added Sugars", amount: "16g", dv: "32%", indent: true },
      { label: "Protein", amount: "0g", bold: true },
      { label: "Vitamin C", amount: "12mg", dv: "13%" },
      { label: "Potassium", amount: "35mg", dv: "1%" },
    ],
    heroOrder: 0,
    motifs: ["apple", "star", "bubble"],
    cardIllustrations: { topLeftLabel: "Zingy", iconType: "smile" },
  },
  {
    slug: "peach-ring",
    name: "Peach Ring",
    shortName: "Peach Ring",
    subtitle: "Juicy Candy Soda",
    backdrop: "#ffd372",
    accent: "#f15b40",
    accentText: "#ffffff",
    buttonShadow: "#2b3d73",
    description:
      "Golden gummy peach rings poured straight into sparkling soda—juicy orchard peach upfront with a sugary, sunny sparkle.",
    longDescription:
      "If you ever wished the dusty-sugar bag of peach rings came ice cold with tiny bubbles, meet your new fridge staple. Real peach puree essence, bright citrus snap, and balanced cane sugar sweetness make every crack of the tab feel like golden hour.",
    tagline: "Juicy gummy peach ring pop",
    badgeText: "REAL FRUIT • CANDY SODA • ",
    canRingText: "REGULAR SODA LIKE CANDY • PEACH RING • 355 ML • ",
    images: [
      "/assets/images/product-peach-ring.jpg",
      "/assets/images/ig-1.jpg",
      "/assets/images/ig-4.jpg",
    ],
    thumbnail: "/assets/images/product-peach-ring.jpg",
    hoverImage: "/assets/images/product-peach-ring-v2.png",
    recommendedThumbnail: "/assets/images/product-peach-ring-v2.png",
    calories: 95,
    sugarG: 20,
    price12: 36.99,
    price24: 69.99,
    price24Sub: 62.99,
    ingredients:
      "Carbonated water, organic cane sugar, white peach juice concentrate, natural peach ring flavor, citric acid, malic acid, beta-carotene & beet juice extract (for color), sea salt.",
    tastingNotes: ["Fuzzy Orchard Peach", "Gummy Sugar Glaze", "Sunny Finish"],
    nutrition: [
      { label: "Calories", amount: "95", bold: true },
      { label: "Total Fat", amount: "0g", dv: "0%", bold: true },
      { label: "Sodium", amount: "15mg", dv: "1%", bold: true },
      { label: "Total Carbohydrate", amount: "22g", dv: "8%", bold: true },
      { label: "Dietary Fiber", amount: "0g", dv: "0%", indent: true },
      { label: "Total Sugars", amount: "20g", indent: true },
      { label: "Includes Added Sugars", amount: "17g", dv: "34%", indent: true },
      { label: "Protein", amount: "0g", bold: true },
      { label: "Vitamin C", amount: "10mg", dv: "11%" },
      { label: "Potassium", amount: "45mg", dv: "1%" },
    ],
    heroOrder: 1,
    motifs: ["peach", "star", "bubble"],
    cardIllustrations: { topLeftLabel: "Sunny", iconType: "spark" },
  },
  {
    slug: "cotton-candy",
    name: "Cotton Candy",
    shortName: "Cotton Candy",
    subtitle: "Spun-Sugar Soda",
    backdrop: "#f6b1cf",
    accent: "#e72f63",
    accentText: "#ffffff",
    buttonShadow: "#0e0e0e",
    description:
      "Fluffy carnival spun-sugar meets wild strawberry fizz. Light, airy, and absurdly drinkable straight from the chilled can.",
    longDescription:
      "We took everything dreamy about warm boardwalk cotton candy—toasted vanilla sugar, bright pink berry notes, melt-in-your-mouth levity—and turned it into a crisp, featherlight soda with zero sticky fingers and zero synthetic dyes.",
    tagline: "Boardwalk spun-sugar berry sparkle",
    badgeText: "REAL FRUIT • CANDY SODA • ",
    canRingText: "REGULAR SODA LIKE CANDY • COTTON CANDY • 355 ML • ",
    images: [
      "/assets/images/product-cotton-candy.jpg",
      "/assets/images/duo-right.jpg",
      "/assets/images/ig-2.jpg",
    ],
    thumbnail: "/assets/images/product-cotton-candy.jpg",
    hoverImage: "/assets/images/product-cotton-candy-v2.png",
    recommendedThumbnail: "/assets/images/product-cotton-candy-v2.png",
    calories: 90,
    sugarG: 19,
    price12: 36.99,
    price24: 69.99,
    price24Sub: 62.99,
    ingredients:
      "Carbonated water, organic cane sugar, strawberry & raspberry juice concentrates, natural spun-sugar & Madagascar vanilla extracts, citric acid, black carrot juice (for color), sea salt.",
    tastingNotes: ["Toasted Vanilla Sugar", "Pink Berry Cloud", "Silky Fizz"],
    nutrition: [
      { label: "Calories", amount: "90", bold: true },
      { label: "Total Fat", amount: "0g", dv: "0%", bold: true },
      { label: "Sodium", amount: "10mg", dv: "0%", bold: true },
      { label: "Total Carbohydrate", amount: "21g", dv: "8%", bold: true },
      { label: "Dietary Fiber", amount: "0g", dv: "0%", indent: true },
      { label: "Total Sugars", amount: "19g", indent: true },
      { label: "Includes Added Sugars", amount: "17g", dv: "34%", indent: true },
      { label: "Protein", amount: "0g", bold: true },
      { label: "Vitamin C", amount: "9mg", dv: "10%" },
      { label: "Potassium", amount: "30mg", dv: "1%" },
    ],
    heroOrder: 2,
    motifs: ["cotton", "swirl", "star"],
    cardIllustrations: { topLeftLabel: "Dreamy", iconType: "heart" },
  },
  {
    slug: "blue-raspberry",
    name: "Blue Raspberry",
    shortName: "Blue Raspberry",
    subtitle: "Sour-Belt Soda",
    backdrop: "#88c1f8",
    accent: "#2b3d73",
    accentText: "#ffffff",
    buttonShadow: "#0e0e0e",
    description:
      "Electric blue-razz sour-belt tang supercharged with snappy bubbles and real blackberry & citrus extracts—no fake blue dye needed.",
    longDescription:
      "That legendary arcade slushy flavor finally grew up (just a tiny bit). Deep navy blackberry notes, bright lemon zest, and a cheeky sour-belt zip keep Blue Raspberry dangerously crushable—colored cleanly with blue spirulina.",
    tagline: "Tangy blue-razz sour-belt pop",
    badgeText: "REAL FRUIT • CANDY SODA • ",
    canRingText: "REGULAR SODA LIKE CANDY • BLUE RASPBERRY • 355 ML • ",
    images: [
      "/assets/images/product-blue-raspberry.jpg",
      "/assets/images/ig-3.jpg",
      "/assets/images/ig-2.jpg",
    ],
    thumbnail: "/assets/images/product-blue-raspberry.jpg",
    hoverImage: "/assets/images/product-blue-raspberry-v2.png",
    recommendedThumbnail: "/assets/images/product-blue-raspberry-v2.png",
    calories: 90,
    sugarG: 19,
    price12: 36.99,
    price24: 69.99,
    price24Sub: 62.99,
    ingredients:
      "Carbonated water, organic cane sugar, raspberry & blackberry juice concentrates, lemon juice, natural blue raspberry flavor, blue spirulina extract (for color), malic acid, sea salt.",
    tastingNotes: ["Tangy Blue Razz", "Zesty Sour Belt", "Cold Slushy Snap"],
    nutrition: [
      { label: "Calories", amount: "90", bold: true },
      { label: "Total Fat", amount: "0g", dv: "0%", bold: true },
      { label: "Sodium", amount: "15mg", dv: "1%", bold: true },
      { label: "Total Carbohydrate", amount: "21g", dv: "8%", bold: true },
      { label: "Dietary Fiber", amount: "0g", dv: "0%", indent: true },
      { label: "Total Sugars", amount: "19g", indent: true },
      { label: "Includes Added Sugars", amount: "16g", dv: "32%", indent: true },
      { label: "Protein", amount: "0g", bold: true },
      { label: "Vitamin C", amount: "14mg", dv: "16%" },
      { label: "Potassium", amount: "40mg", dv: "1%" },
    ],
    heroOrder: 3,
    motifs: ["berry", "bolt", "bubble"],
    cardIllustrations: { topLeftLabel: "Electric", iconType: "leaf" },
  },
  {
    slug: "candy-box",
    name: "Candy Box",
    shortName: "Candy Box",
    subtitle: "Variety Pack • All 4 Flavors",
    backdrop: "#ffd372",
    accent: "#f15b40",
    accentText: "#ffffff",
    buttonShadow: "#0e0e0e",
    description:
      "Can't pick just one candy aisle favorite? Get Sour Apple, Peach Ring, Cotton Candy, and Blue Raspberry together in one fridge-ready case.",
    longDescription:
      "Every Candy Box packs equal pours of all four launch flavors—3 of each in the 12-pack, 6 of each in the 24-pack. Crack one for movie night, hand one to your crush, and settle the flavor debate once and for all.",
    tagline: "Mixed 12/24-pack of all 4 flavors",
    badgeText: "VARIETY PACK • ALL 4 FLAVORS • ",
    canRingText: "CANDRYNKS • CANDY BOX • ALL 4 FLAVORS • ",
    images: [
      "/assets/images/product-candy-box.jpg",
      "/assets/images/banner-fridge.jpg",
      "/assets/images/ig-2.jpg",
    ],
    thumbnail: "/assets/images/product-candy-box.jpg",
    hoverImage: "/assets/images/banner-fridge.jpg",
    calories: 90,
    sugarG: 19,
    price12: 36.99,
    price24: 69.99,
    price24Sub: 62.99,
    ingredients:
      "Includes Sour Apple, Peach Ring, Cotton Candy, and Blue Raspberry. All made with carbonated water, organic cane sugar, real fruit juice concentrates, natural candy flavor extracts, botanical colors, and a pinch of sea salt. Vegan & gluten-free.",
    tastingNotes: ["Sour Apple", "Peach Ring", "Cotton Candy", "Blue Raspberry"],
    nutrition: [
      { label: "Calories", amount: "90–95", bold: true },
      { label: "Total Fat", amount: "0g", dv: "0%", bold: true },
      { label: "Sodium", amount: "10–15mg", dv: "1%", bold: true },
      { label: "Total Carbohydrate", amount: "21–22g", dv: "8%", bold: true },
      { label: "Dietary Fiber", amount: "0g", dv: "0%", indent: true },
      { label: "Total Sugars", amount: "19–20g", indent: true },
      { label: "Includes Added Sugars", amount: "16–17g", dv: "32–34%", indent: true },
      { label: "Protein", amount: "0g", bold: true },
      { label: "Vitamin C", amount: "9–14mg", dv: "10–16%" },
      { label: "Potassium", amount: "30–45mg", dv: "1%" },
    ],
    isVariety: true,
    motifs: ["star", "bubble", "swirl"],
    cardIllustrations: { topLeftLabel: "Variety", iconType: "spark" },
  },
];

export const HERO_FLAVORS = PRODUCTS.filter((p) => !p.isVariety);

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const BENEFIT_CARDS = [
  {
    id: "taste",
    title: "CANDY-SHOP TASTE",
    shortLabel: "CANDY TASTE",
    copy: "Nostalgic candy flavor in a crisp, sparkling soda. Zero boring sips.",
    color: "#195e1c",
    bg: "#acd084",
    icon: "wave" as const,
  },
  {
    id: "balance",
    title: "CRISP & FIZZY",
    shortLabel: "CRISP & FIZZY",
    copy: "Real cane sugar balanced around 90 calories. Bold sweetness without the syrupy heaviness.",
    color: "#f15b40",
    bg: "#ffd372",
    icon: "sparkles" as const,
  },
  {
    id: "clean",
    title: "REAL FRUIT EXTRACTS",
    shortLabel: "CLEAN COLORS",
    copy: "Colored naturally with spirulina, beet, and black carrot. Zero artificial dyes.",
    color: "#e72f63",
    bg: "#f6b1cf",
    icon: "fruit" as const,
  },
  {
    id: "vegan",
    title: "100% VEGAN",
    shortLabel: "100% VEGAN",
    copy: "Plant-based, gluten-free fizzy joy crafted for everyone at the hangout.",
    color: "#2b3d73",
    bg: "#88c1f8",
    icon: "leaf" as const,
  },
];

export const FAQ_ITEMS = [
  {
    q: "Wait—are candrynks diet sodas or regular sodas?",
    a: "They're regular sodas that taste like candy! No fake sweeteners, no bitter stevia finish, no chalky prebiotic aftertaste. Just real organic cane sugar, crisp bubbles, and bold candy-shop flavor at 90–95 calories per 355ml can.",
  },
  {
    q: "How do you get such vibrant flavors without artificial dyes?",
    a: "We pair real fruit juice concentrates (Granny Smith apple, white peach, berry) with natural botanical extracts like blue spirulina, beet juice, black carrot, and safflower. Bright color, zero Red 40 or Blue 1.",
  },
  {
    q: "Do candrynks contain caffeine?",
    a: "Nope! Every flavor is 100% caffeine-free so you can crack a Peach Ring at midnight movie night or hand a Blue Raspberry to your friends after dinner.",
  },
  {
    q: "How does Subscribe & Save 10% work?",
    a: "Pick any 24-pack, choose 'Subscribe and save 10%' ($62.99 instead of $69.99), and we'll drop a fresh case at your door every 4 weeks. Swap flavors, skip a month, pause, or cancel in two clicks—no phone calls ever.",
  },
  {
    q: "How much is shipping and how fast do you ship?",
    a: "Orders over $35 ship free across the US and Canada—meaning every single 12-pack, 24-pack, or Candy Box qualifies automatically! Orders pack out within 1 business day and arrive in 2–5 business days.",
  },
  {
    q: "Are your cans recyclable, vegan, and gluten-free?",
    a: "Yes, yes, and yes! Every sleek 355ml aluminum can is infinitely recyclable, and all four flavors are 100% vegan, gluten-free, and non-GMO.",
  },
];

export const STOCKISTS = [
  {
    city: "Brooklyn, NY",
    name: "Pop & Corner Pantry",
    address: "214 Bedford Ave",
    hours: "Daily 8am – 10pm",
    flavor: "#acd084",
  },
  {
    city: "Montreal, QC",
    name: "Dépanneur Sucre",
    address: "4082 Rue Saint-Denis",
    hours: "Daily 9am – 11pm",
    flavor: "#f6b1cf",
  },
  {
    city: "Los Angeles, CA",
    name: "Silver Lake Sundries",
    address: "3519 Sunset Blvd",
    hours: "Daily 8am – 9pm",
    flavor: "#ffd372",
  },
  {
    city: "Toronto, ON",
    name: "Fizz & Co. Bottle Shop",
    address: "918 Queen St W",
    hours: "Tue–Sun 10am – 9pm",
    flavor: "#88c1f8",
  },
  {
    city: "Austin, TX",
    name: "Eastside Market Club",
    address: "1704 E Cesar Chavez St",
    hours: "Daily 9am – 10pm",
    flavor: "#ffd372",
  },
  {
    city: "Vancouver, BC",
    name: "Mount Pleasant Goods",
    address: "2945 Main St",
    hours: "Daily 9am – 8pm",
    flavor: "#acd084",
  },
  {
    city: "Chicago, IL",
    name: "Wicker Park Soda Bar",
    address: "1522 N Milwaukee Ave",
    hours: "Daily 10am – 10pm",
    flavor: "#88c1f8",
  },
  {
    city: "San Francisco, CA",
    name: "Mission Candy Mart",
    address: "684 Valencia St",
    hours: "Daily 9am – 11pm",
    flavor: "#f6b1cf",
  },
];

export const FREE_SHIPPING_THRESHOLD = 35;
