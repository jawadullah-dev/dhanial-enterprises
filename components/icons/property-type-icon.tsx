import {
  Building2,
  Home,
  LandPlot,
  SearchCheck,
  Store,
} from "lucide-react";
import type { PropertyType } from "@/data/listings";

export function PropertyTypeIcon({
  type,
  className = "h-5 w-5",
}: {
  type: PropertyType;
  className?: string;
}) {
  switch (type) {
    case "apartment":
      return <Building2 className={className} />;
    case "house":
      return <Home className={className} />;
    case "plaza/shop":
      return <Store className={className} />;
    case "wanted":
      return <SearchCheck className={className} />;
    default:
      return <LandPlot className={className} />;
  }
}
