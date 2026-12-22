import {
  BedDouble,
  Bus,
  Camera,
  Car,
  Footprints,
  Plane,
  TrainFront,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { TimelineItem } from "../types";

const icons = new Map<NonNullable<TimelineItem["kind"]>, LucideIcon>([
  ["train", TrainFront],
  ["bus", Bus],
  ["taxi", Car],
  ["flight", Plane],
  ["walk", Footprints],
  ["food", Utensils],
  ["stay", BedDouble],
  ["activity", Camera],
]);

export function timelineIcon(kind: TimelineItem["kind"]): LucideIcon {
  return (kind && icons.get(kind)) || Footprints;
}
