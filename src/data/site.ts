import meta from "../../public/img-meta.json";

export type ImgKey = keyof typeof meta;
export const ratio = (k: ImgKey) => (meta as Record<string, number>)[k] ?? 1.5;

export const brand = {
  name: "Artini Bali Groups",
  email: "booking@artinibaligroups.com",
  phone: "+62 361 978442",
  phoneHref: "tel:+62361978442",
  address: "Jl. Bisma, Ubud, Gianyar, Bali 80571",
  blurb: "Discover authentic Balinese hospitality with Artini Bali Groups. Boutique stays in the heart of Ubud.",
};

export type FacilityIcon =
  | "utensils" | "waves" | "flower" | "trees" | "pin" | "landmark"
  | "wifi" | "plane" | "home" | "sprout" | "heart" | "sun";

export type Room = { name: string; bed: string; size: string; view: string; img: ImgKey };
export type Review = { text: string; name: string };
export type Facility = { icon: FacilityIcon; name: string; line: string };

export type Property = {
  slug: string;
  name: string;
  short: string;
  area: string;
  tagline: string;
  headline: string;
  intro: string;
  highlights: string[];
  address: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  waDisplay: string;
  book: string;
  hero: ImgKey;
  cover: ImgKey;
  thumb: ImgKey;
  heroVariant: "full" | "split" | "mosaic";
  heroSet: ImgKey[];
  overview: ImgKey[];
  facilityImg: ImgKey;
  reviewImg: ImgKey;
  contactImg: ImgKey;
  rooms: Room[];
  facilities: Facility[];
  gallery: ImgKey[];
  reviews: Review[];
};

const wa = (n: string) => `https://wa.me/${n}`;
export { wa };

export const properties: Property[] = [
  {
    slug: "artini-2-cottages",
    name: "Artini 2 Cottages",
    short: "Authentic Balinese bungalows with tropical gardens, a pool and cultural charm.",
    area: "Garden bungalows on Jl. Hanoman",
    tagline: "Your serene getaway in Ubud awaits",
    headline: "Nestled in the|cultural heart of Ubud",
    intro:
      "A serene sanctuary in lush tropical gardens, where authentic Balinese charm meets modern comfort. Traditional cottages with spacious interiors and garden or rice field views invite rest and rejuvenation.",
    highlights: ["Traditional Balinese cottages", "Garden and rice field views", "Large outdoor pool", "Walk to central Ubud"],
    address: "Jl. Hanoman, Ubud, Gianyar, Bali 80571",
    phone: "+62 361 975689",
    phoneHref: "tel:+62361975689",
    whatsapp: "6281547117162",
    waDisplay: "+62 815 4711 7162",
    book: "https://bookingku.bookandlink.com/widget?id=artini-2-cottage-ubud",
    hero: "a2-cover",
    cover: "a2-cover",
    thumb: "a2-g3",
    heroVariant: "full",
    heroSet: ["a2-cover", "a2-g3", "a2-g8"],
    overview: ["a2-g5", "a2-g4", "a2-g9"],
    facilityImg: "a2-g6",
    reviewImg: "a2-g8",
    contactImg: "a2-g10",
    rooms: [
      { name: "Deluxe Garden Double", bed: "1 queen bed", size: "30 m²", view: "Garden view", img: "a2-g2" },
      { name: "Deluxe Garden Twin", bed: "2 twin beds", size: "30 m²", view: "Garden view", img: "a2-g1" },
    ],
    facilities: [
      { icon: "waves", name: "Outdoor pool", line: "Relax by the pool surrounded by lush greenery." },
      { icon: "landmark", name: "Balinese architecture", line: "Authentic Balinese design and charm." },
      { icon: "trees", name: "Garden views", line: "Serene views of tropical gardens and rice fields." },
      { icon: "wifi", name: "Free Wi-Fi", line: "Complimentary high-speed Wi-Fi." },
      { icon: "utensils", name: "Restaurant", line: "Local and international dishes in a cosy setting." },
      { icon: "plane", name: "Airport transfer", line: "Convenient pick-up and drop-off service." },
    ],
    gallery: ["a2-cover", "a2-g5", "a2-g3", "a2-g2", "a2-g10", "a2-g8", "a2-g4", "a2-g6", "a2-g9", "a2-g1"],
    reviews: [
      { name: "Marjolein B", text: "A lovely place near the center of Ubud. After a day in the rice fields, you can relax in the pool. Very friendly and helpful employees. Excellent breakfast, the smoothie bowl with dragon fruit is highly recommended." },
      { name: "Sophie B", text: "Very nice stay in Ubud, with a great location! Our room was clean and tidy, and there was also a large swimming pool. The breakfast was well organised and the staff are very nice and helpful." },
      { name: "RainbowTravellersMJ", text: "It was perfect, an oasis of calm away from the busy Hanoman road. The cottages are very private, comfortable and spacious, the garden is beautiful and the pool is large." },
      { name: "Peter B", text: "The staff is very friendly, the breakfast is delicious and a nice swimming pool is located in a beautiful garden. The room was also very spacious for the three of us with a view of the pool." },
      { name: "David L", text: "A tranquil oasis just off the main drag, placed conveniently for easy access to Ubud. The room was spacious and well appointed." },
      { name: "Topaz H", text: "A warm thank you to this family who opened their home and made me feel a sense of home. As a frequent Bali traveller, after a month in some of the most sacred places of Bali, I ended my stay here." },
    ],
  },
  {
    slug: "artini-bisma-ubud",
    name: "Artini Bisma Ubud",
    short: "A peaceful sanctuary among rice fields and tranquil pools, minutes from central Ubud.",
    area: "Rice field views on Jl. Bisma",
    tagline: "Escape to luxury at Artini Bisma Ubud",
    headline: "Rice field views|in the heart of Ubud",
    intro:
      "A serene, luxurious retreat surrounded by the lush rice fields of Bali. Modern luxury blends with traditional Balinese architecture, with spacious rooms, two pools and a true connection to Bali’s cultural essence.",
    highlights: ["Two outdoor pools", "Suites facing the rice paddies", "Quiet street near Monkey Forest", "All-day restaurant"],
    address: "Jl. Bisma, Ubud, Gianyar, Bali 80571",
    phone: "+62 361 978442",
    phoneHref: "tel:+62361978442",
    whatsapp: "6282147333367",
    waDisplay: "+62 821 4733 3367",
    book: "https://bookingku.bookandlink.com/booking-page.php?id=artini-bisma-ubud-hotel",
    hero: "hero-1",
    cover: "bi-i2",
    thumb: "bi-cover",
    heroVariant: "split",
    heroSet: ["hero-1", "bi-cover", "bi-g5"],
    overview: ["bi-wide", "bi-g7", "about-2"],
    facilityImg: "bi-g1",
    reviewImg: "bi-g6",
    contactImg: "vision-2",
    rooms: [
      { name: "Premier Garden View", bed: "Queen & twin beds", size: "52 m²", view: "Garden view", img: "bi-hero" },
      { name: "Suite Paddies View", bed: "1 queen bed", size: "60 m²", view: "Rice field view", img: "bi-g9" },
      { name: "Deluxe Pool View", bed: "Queen & twin bed", size: "38 m²", view: "Pool view", img: "bi-room3" },
    ],
    facilities: [
      { icon: "waves", name: "Outdoor pools", line: "Two refreshing pools for relaxation." },
      { icon: "utensils", name: "Restaurant", line: "Serving breakfast, lunch and dinner." },
      { icon: "pin", name: "Center location", line: "Easy access to Ubud’s top attractions." },
      { icon: "wifi", name: "Free Wi-Fi", line: "Complimentary Wi-Fi throughout." },
      { icon: "sprout", name: "Rice paddy views", line: "Serene views of gardens and rice fields." },
      { icon: "plane", name: "Airport transfer", line: "Convenient pick-up and drop-off service." },
    ],
    gallery: ["hero-1", "bi-cover", "bi-g5", "bi-g2", "bi-wide", "bi-g1", "bi-i1", "about-1", "bi-g9", "bi-g8", "bi-g6", "hero-2"],
    reviews: [
      { name: "Nevine", text: "The outside gardens in the hotel are really beautiful and peaceful. The pool overlooks a rice paddy and the road is very close to everything but quieter than the parallel roads. The room was very big and the bed very comfortable." },
      { name: "Hagit", text: "The settings are delightful, the big pool and the smaller one overlooking rice fields. The dining area is outdoors, overlooking the pool and flowers. The view from our room was great." },
      { name: "Ingvild", text: "Very central location, but still quiet. I had a room overlooking the rice field, fantastic. Beautiful wooden furniture. Great staff. Great value for money!" },
      { name: "Brigitte", text: "Very well located on Jl. Bisma, a rather quiet street close to downtown Ubud, about ten minutes to Monkey Forest. The garden and the two pools are beautiful." },
      { name: "Catherine", text: "Beautiful staff, two lovely pools, both very tranquil. Location is very central." },
      { name: "Larissa", text: "The location was fabulous, just off the Monkey Forest road but close to everything. The hotel is beautiful and well-maintained. We stayed twice during our time in Ubud." },
    ],
  },
  {
    slug: "artropeace-ubud-retreat-villas",
    name: "Artropeace Ubud Retreat & Villas",
    short: "Wooden villas in calm green landscapes, an ideal haven for wellness seekers.",
    area: "Wooden villas and yoga shala",
    tagline: "Recharge and reconnect",
    headline: "A sanctuary to|recharge and reconnect",
    intro:
      "Wooden villas in a peaceful garden, made for yoga retreats, spiritual healing or simply a quiet escape. Guided yoga, meditation and holistic programmes support your journey to balance.",
    highlights: ["Dedicated yoga shala", "Daily yoga and meditation", "Holistic wellness programmes", "Wooden villas in the garden"],
    address: "Jl. Bisma, Ubud, Gianyar, Bali 80571",
    phone: "+62 361 978443",
    phoneHref: "tel:+62361978443",
    whatsapp: "62895393463383",
    waDisplay: "+62 895 3934 63383",
    book: "https://bookingku.bookandlink.com/widget?id=artropeace-ubud-retreat-villas",
    hero: "ar-g5",
    cover: "ar-g5",
    thumb: "ar-i2",
    heroVariant: "mosaic",
    heroSet: ["ar-g5", "ar-hero", "ar-cover"],
    overview: ["ar-i1", "ar-g4", "ar-g2"],
    facilityImg: "ar-g3",
    reviewImg: "ar-g1",
    contactImg: "blog-3",
    rooms: [
      { name: "Wooden Villa with Garden View", bed: "1 queen bed", size: "30 m²", view: "Garden view", img: "ar-room1" },
      { name: "Wooden Villa with Paddy View", bed: "1 queen bed", size: "30 m²", view: "Rice field view", img: "ar-room2" },
    ],
    facilities: [
      { icon: "utensils", name: "Restaurant", line: "Serving breakfast, lunch and dinner." },
      { icon: "waves", name: "Swimming pool", line: "Outdoor pool for relaxation." },
      { icon: "flower", name: "Yoga shala", line: "Dedicated space for yoga retreats." },
      { icon: "sun", name: "Yoga & meditation", line: "Scheduled sessions to relax and renew." },
      { icon: "heart", name: "Wellness activity", line: "Holistic programmes for mind and body." },
      { icon: "pin", name: "Prime location", line: "Centrally located in Ubud." },
    ],
    gallery: ["ar-g5", "ar-cover", "ar-hero", "ar-g1", "ar-i2", "ar-g3", "ar-room2", "ar-g4", "ar-i1", "ar-room1", "ar-g2", "blog-3"],
    reviews: [
      { name: "Lily Anderson", text: "A truly rejuvenating experience! The peaceful atmosphere allowed me to disconnect from daily stress and reconnect with myself. The yoga sessions were transformative." },
      { name: "Lucas Bennett", text: "The best wellness retreat I’ve ever experienced! A peaceful haven with incredible spa treatments, yoga and meditation. I left feeling relaxed, refreshed and recharged." },
      { name: "Ava Parker", text: "I came for a yoga retreat and it exceeded all my expectations. The serene surroundings, excellent instructors and holistic approach made it a life-changing experience." },
      { name: "Ethan Clark", text: "The perfect balance of relaxation and wellness. The staff made sure I felt at home from the moment I arrived. A peaceful retreat I’ll definitely visit again!" },
      { name: "Grace Mitchell", text: "A perfect place for anyone seeking peace and wellness. The environment is so calming and the wellness programmes are personalised." },
      { name: "Max Thompson", text: "I spent a week here and it was pure bliss. The yoga classes, meditation spaces and serene surroundings were the perfect escape." },
    ],
  },
];

/** "01 Apr 2025" → "2025-04-01" for <time dateTime>. */
export const isoDate = (d: string) => {
  const [day, mon, year] = d.split(" ");
  const m = "JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(mon) / 3 + 1;
  return `${year}-${String(m).padStart(2, "0")}-${day.padStart(2, "0")}`;
};

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);

export const groupFacilities: (Facility & { img: ImgKey; wide?: boolean })[] = [
  { icon: "utensils", name: "Restaurant", line: "All-day dining with local favourites and international dishes.", img: "bi-g2" },
  { icon: "waves", name: "Swimming pools", line: "Outdoor pools surrounded by tropical gardens.", img: "ar-g4", wide: true },
  { icon: "flower", name: "Yoga shala", line: "Open space for yoga, meditation and retreat.", img: "ar-g3" },
  { icon: "trees", name: "Tropical gardens", line: "Lush greenery for a peaceful atmosphere.", img: "a2-g9" },
  { icon: "pin", name: "Center location", line: "The heart of Ubud, close to top attractions.", img: "bi-wide" },
  { icon: "landmark", name: "Balinese ambience", line: "Traditional design with local cultural charm.", img: "a2-g6", wide: true },
];

export const faqs = [
  { q: "What is Artini Bali Groups?", a: "A family-owned hospitality brand offering boutique stays in the heart of Ubud, blending traditional Balinese design with modern comforts." },
  { q: "What makes Artini Bali Groups unique?", a: "Our properties reflect Bali’s culture and heritage, with lush gardens and serene views for a tranquil escape." },
  { q: "What types of accommodation are available?", a: "Traditional Balinese bungalows, deluxe rooms with rice field views and wellness-focused villas at Artropeace." },
  { q: "Where are your properties located?", a: "In Ubud, surrounded by rice paddies and tropical gardens, a short distance from Ubud’s cultural landmarks." },
  { q: "What activities are available?", a: "Yoga, wellness retreats, guided tours, spa treatments, and nearby temples, rice terraces and Ubud’s art scene." },
  { q: "Do you offer wellness retreats or yoga programmes?", a: "Yes, especially at Artropeace: yoga, meditation, detox programmes and holistic healing tailored to you." },
  { q: "Is Artini Bali Groups family-friendly?", a: "Yes. Spacious rooms and tranquil settings make our stays perfect for families." },
  { q: "What is the best time to visit Ubud?", a: "The dry season, April to October, is ideal for outdoor activities and wellness programmes." },
  { q: "How can I book a stay?", a: "Book directly online for any property, or contact our reservation team by email, phone or WhatsApp." },
];

export type Article = {
  slug: string;
  title: string;
  date: string;
  img: ImgKey;
  excerpt: string;
  points: { h: string; p: string }[];
  side: ImgKey;
};

export const articles: Article[] = [
  {
    slug: "why-ubud-is-the-perfect-destination-for-a-relaxing-bali-retreat",
    title: "Why Ubud is the perfect destination for a relaxing Bali retreat",
    date: "01 Apr 2025",
    img: "ar-cover",
    side: "a2-g9",
    excerpt: "Tranquil, green and rich in culture, Ubud is the place to slow down, unwind and reconnect with nature.",
    points: [
      { h: "The tranquil charm of Ubud", p: "Rice paddies, terraced hills and jungle give Ubud a calm unmatched on the island. Life slows down here." },
      { h: "A haven for relaxation", p: "Each Artini property is designed to harmonise with Ubud’s nature, for solo travellers, couples and groups." },
      { h: "Artini 2 Cottages", p: "Traditional Balinese cottages among gardens, close to the Sacred Monkey Forest and the town centre." },
      { h: "Artini Bisma Ubud", p: "Elegant rooms, a relaxing pool and breathtaking rice field views for body and mind." },
      { h: "Artropeace", p: "A dedicated wellness escape with a yoga shala, meditation spaces, a garden and a tranquil pool." },
      { h: "Yoga in Ubud", p: "Ubud is Bali’s spiritual hub, with workshops, teacher training and retreats for every level." },
    ],
  },
  {
    slug: "the-best-boutique-hotels-in-ubud-for-an-authentic-balinese-experience",
    title: "The best boutique hotels in Ubud for an authentic Balinese experience",
    date: "01 Apr 2025",
    img: "ar-g4",
    side: "a2-g5",
    excerpt: "Fewer rooms, more attention: boutique stays let you experience Ubud’s architecture, gardens and hospitality up close.",
    points: [
      { h: "What makes a boutique hotel special", p: "Fewer rooms mean more attention to detail and a higher level of personal service." },
      { h: "Built with the landscape", p: "Local materials, Balinese architecture and lush gardens create a peaceful oasis." },
      { h: "Artini 2 Cottages", p: "Thatched roofs, wooden accents and open-air spaces in the heart of Ubud." },
      { h: "Artini Bisma Ubud", p: "Balinese and contemporary design, with rooms overlooking green rice fields." },
      { h: "Artropeace", p: "A wellness-focused stay with a yoga shala, an outdoor pool and tranquil gardens." },
      { h: "Close to culture", p: "The Sacred Monkey Forest, Ubud Palace and local galleries are all nearby." },
    ],
  },
  {
    slug: "top-5-wellness-and-yoga-retreats-in-ubud-for-your-next-bali-getaway",
    title: "Top 5 wellness and yoga retreats in Ubud for your next Bali getaway",
    date: "01 Apr 2025",
    img: "blog-3",
    side: "ar-g1",
    excerpt: "From open-air shalas to rice field views, here is where to recharge body and mind in Bali’s spiritual heart.",
    points: [
      { h: "Why Ubud for wellness", p: "Studios, healers and retreats sit among rice paddies, jungle and rivers: the ideal backdrop to heal." },
      { h: "Artropeace Ubud Retreat", p: "Our flagship for yoga, meditation, detox and holistic healing in a peaceful garden." },
      { h: "Artini 2 Cottages", p: "An intimate, traditional base for practising yoga, meditating or relaxing by the pool." },
      { h: "Artini Bisma Ubud", p: "Luxury and wellness combined, with spa treatments and rice field views." },
      { h: "For every level", p: "Whether you are a seasoned yogi or new to the practice, Ubud has a retreat for you." },
      { h: "Plan your retreat", p: "Visit in the dry season, April to October, and book directly with our team." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const allReviews = properties.flatMap((p) => p.reviews.map((r, i) => ({ ...r, stay: p.name, img: p.gallery[(i * 3 + 1) % p.gallery.length] })));

export const homeHero: ImgKey[] = ["hero-1", "a2-cover", "hero-2", "ar-g5"];
