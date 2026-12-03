import type { Area, Language } from "../types";
import photos from "./photos.json";
import stopPhotos from "./stopPhotos.json";
import { trip } from "./trip";
type DestinationPhoto = {
  src: string;
  alt: string;
  source?: string;
  author?: string;
  license?: string;
  licenseUrl?: string;
  thumbnailPosition?: string;
  coverPosition?: string;
};

export const destinationPhotos: Record<Area, DestinationPhoto> = {
  Sapporo: {
    ...photos.sapporo,
    alt: "Snow-covered Odori Park in Sapporo, photographed during a past snow festival",
  },
  Jozankei: {
    ...photos.jozankei,
    alt: "Momiji-yu hot spring at Hanamomiji in Jozankei",
  },
  "Asahikawa / Biei": {
    ...photos.biei,
    alt: "Winter landscape in Biei, Hokkaido",
  },
  Tokyo: { ...photos.tokyo, alt: "Tokyo skyline" },
  Otaru: { src: trip.hero, alt: "Illustration inspired by Otaru in winter" },
};

const tokyoDayPhotos: Record<
  string,
  Omit<DestinationPhoto, "alt"> & { alt: Record<Language, string> }
> = {
  "2026-12-25": {
    src: photos["Roppongi Keyakizaka Illumination"].src,
    alt: {
      en: "Roppongi Keyakizaka winter lights with Tokyo Tower in the distance",
      zh: "六本木榉坂通冬季灯饰与远处的东京铁塔",
    },
  },
  "2026-12-26": {
    src: photos["Odaiba Rainbow Fireworks"].src,
    thumbnailPosition: "66% center",
    coverPosition: "center 30%",
    alt: {
      en: "Odaiba Rainbow Fireworks above Rainbow Bridge",
      zh: "台场彩虹烟花在彩虹大桥上空绽放",
    },
  },
  "2026-12-27": {
    src: photos["Shibuya Scramble Crossing"].src,
    alt: { en: "Shibuya Scramble Crossing", zh: "涩谷十字路口" },
  },
  "2026-12-28": {
    src: photos["Ginza-dori at Night"].src,
    alt: { en: "Ginza-dori at night", zh: "银座通夜景" },
  },
  "2026-12-29": {
    src: stopPhotos["Narita International Airport"].src,
    alt: { en: "Aerial view of Narita Airport", zh: "成田机场航拍" },
  },
};

export function itineraryPhoto(
  day: { date: string; area: Area },
  lang: Language,
): DestinationPhoto {
  const photo = day.area === "Tokyo" ? tokyoDayPhotos[day.date] : undefined;
  return photo
    ? { ...photo, alt: photo.alt[lang] }
    : destinationPhotos[day.area];
}
