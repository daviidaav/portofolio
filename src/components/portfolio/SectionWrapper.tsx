import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { BackgroundPattern } from "./BackgroundPattern";

interface SectionWrapperProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  bg?: boolean;
  pattern?: "grid" | "dot";
  patternOpacity?: number;
  className?: string;
}

export const SectionWrapper = ({
  id,
  eyebrow,
  title,
  description,
  children,
  bg = false,
  pattern,
  patternOpacity,
  className = "",
}: SectionWrapperProps) => (
  <section
    id={id}
    className={`section-padding ${bg ? "bg-surface" : ""} relative overflow-hidden ${className}`}
  >
    {pattern && <BackgroundPattern variant={pattern} opacity={patternOpacity} />}
    <div className="container-custom relative">
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      </Reveal>
      {children}
    </div>
  </section>
);
