type PatternVariant = "grid" | "dot";

interface BackgroundPatternProps {
  variant?: PatternVariant;
  opacity?: number;
}

const patternClass: Record<PatternVariant, string> = {
  grid: "grid-pattern",
  dot: "dot-pattern",
};

export const BackgroundPattern = ({ variant = "dot", opacity = 30 }: BackgroundPatternProps) => (
  <div
    className={`absolute inset-0 ${patternClass[variant]} opacity-${opacity}`}
    aria-hidden
  />
);
