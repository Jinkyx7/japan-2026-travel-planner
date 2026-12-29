export type Language = "en" | "zh";
export type Localized = { en: string; zh: string };
export type Area =
  "Sapporo" | "Otaru" | "Jozankei" | "Asahikawa / Biei" | "Tokyo";
export type Place = {
  id: string;
  nameEn: string;
  nameZh: string;
  nameJa: string;
  nameRomaji?: string;
  category:
    | "attraction"
    | "restaurant"
    | "cafe"
    | "shopping"
    | "hotel"
    | "station"
    | "transport"
    | "airport"
    | "photo";
  area: Area;
  coordinates?: { lat: number; lng: number };
  googleMapsUrl: string;
  googlePlaceId?: string;
  mapReference?: Localized;
  mapQuery?: string;
  website?: string;
  notes?: Localized;
};
export type Traveller = { id: string; displayName: string; color: string };
export type TimelineItem = {
  summary?: Localized;
  timeLabel?: Localized;
  relatedPlaceIds?: string[];
  flightId?: string;
  transferSteps?: Localized[];
  transportSources?: { label: string; url: string }[];
  id: string;
  time?: string;
  title: Localized;
  note?: Localized;
  placeId?: string;
  kind?:
    "train" | "flight" | "bus" | "taxi" | "walk" | "food" | "stay" | "activity";
  transport?: {
    originId: string;
    destinationId: string;
    duration?: string;
    price?: string;
    confirmed?: boolean;
    passengers?: number;
  };
  plan?: "A" | "B";
  emphasis?: "must-do" | "deadline" | "booking" | "confirmed-booking";
};
export type TripDay = {
  id: string;
  date: string;
  area: Area;
  name: Localized;
  nameJa: string;
  summary: Localized;
  items: TimelineItem[];
  accommodationId?: string;
  pending?: boolean;
  note?: Localized;
};
export type Restaurant = {
  id: string;
  placeId: string;
  dish: Localized;
  meal: Localized;
  price?: string;
  choice: "primary" | "backup";
};
export type ShoppingItem = {
  id: string;
  nameEn: string;
  nameZh: string;
  nameJa: string;
  category: Localized;
  recommendedPlaces: string[];
  notes: Localized;
};
export type Currency = "JPY" | "NZD" | "CNY";
export type ExpenseCategory =
  "food" | "transport" | "accommodation" | "shopping" | "activities" | "other";
export type Expense = {
  id: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  currency: Currency;
  paidBy: string;
  date: string;
  /** Server-recorded time when this expense was added. */
  createdAt?: string;
  participantIds: string[];
  shares?: Record<string, number>;
  note?: string;
  linkedItemId?: string;
  /** An explicit assertion that this payment completes the linked item's bill. */
  itemPaidInFull?: boolean;
  /** Server revision used to detect simultaneous edits. */
  version?: number;
};
