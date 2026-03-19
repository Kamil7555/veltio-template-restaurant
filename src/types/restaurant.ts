export interface Image {
  src: string;
  alt: string;
  width: number;
  height: number;
}

// --- Menu ---

export type DietaryTag = "vegetarian" | "vegan" | "gluten-free" | "spicy";

export interface MenuItem {
  name: string;
  description?: string;
  price: string;
  tags?: DietaryTag[];
  featured?: boolean;
}

export interface MenuCategory {
  title: string;
  description?: string;
  items: MenuItem[];
}

// --- About ---

export interface ChefInfo {
  name: string;
  title: string;
  bio: string;
  image: Image;
}

export interface Stat {
  value: string;
  label: string;
}

export interface AboutSection {
  story: string;
  image: Image;
  chef?: ChefInfo;
  stats?: Stat[];
}

// --- Hours ---

export interface DayHours {
  day: string;
  hours: string;
  isClosed?: boolean;
}

// --- Reviews ---

export interface Review {
  quote: string;
  name: string;
  rating?: number;
  date?: string;
  source?: string;
}

// --- Contact ---

export interface Address {
  street: string;
  city: string;
  zip: string;
}

export interface ContactInfo {
  address: Address;
  phone: string;
  email: string;
  socials?: {
    instagram?: string;
    facebook?: string;
    tripadvisor?: string;
  };
  mapUrl?: string;
}

// --- Reservation ---

export interface ReservationConfig {
  enabled: boolean;
  method: "phone" | "email" | "link";
  externalUrl?: string;
  note?: string;
}

// --- Root ---

export interface RestaurantData {
  name: string;
  tagline: string;
  siteUrl: string;

  heroImage: Image;
  heroSubtitle?: string;

  about: AboutSection;
  menu: MenuCategory[];
  gallery: Image[];
  hours: DayHours[];
  reviews: Review[];
  contact: ContactInfo;
  reservation: ReservationConfig;

  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}
