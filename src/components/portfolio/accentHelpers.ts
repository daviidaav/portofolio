type AccentColor = "accent" | "warm";

export const accentGradientClass = (accent: AccentColor): string =>
  accent === "warm" ? "bg-gradient-warm" : "bg-gradient-accent";

export const accentHslVar = (accent: AccentColor): string =>
  accent === "warm" ? "accent-warm" : "accent";
