import type { LucideIcon } from "lucide-react";
import { accentGradientClass } from "./accentHelpers";

type AccentColor = "accent" | "warm";

interface IconBoxProps {
  icon: LucideIcon;
  accent?: AccentColor;
  withBorder?: boolean;
}

export const IconBox = ({ icon: Icon, accent = "accent", withBorder = false }: IconBoxProps) => (
  <div
    className={`w-12 h-12 rounded-xl grid place-items-center ${accentGradientClass(accent)} ${
      withBorder ? "border border-border" : ""
    }`}
  >
    <Icon className="w-5 h-5 text-white" />
  </div>
);
