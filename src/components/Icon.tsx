import { Flower2, Heart, House, Landmark, MapPin, Plane, Sprout, Sun, Trees, UtensilsCrossed, Waves, Wifi } from "lucide-react";
import type { FacilityIcon } from "@/data/site";

const map = {
  utensils: UtensilsCrossed,
  waves: Waves,
  flower: Flower2,
  trees: Trees,
  pin: MapPin,
  landmark: Landmark,
  wifi: Wifi,
  plane: Plane,
  home: House,
  sprout: Sprout,
  heart: Heart,
  sun: Sun,
};

export default function Icon({ name, size = 22 }: { name: FacilityIcon; size?: number }) {
  const C = map[name];
  return <C aria-hidden width={size} height={size} strokeWidth={1.6} />;
}
