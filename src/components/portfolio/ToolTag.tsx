interface ToolTagProps {
  label: string;
}

export const ToolTag = ({ label }: ToolTagProps) => (
  <span className="px-2.5 py-1 text-[11px] text-mono bg-secondary/80 text-secondary-foreground rounded-md border border-border hover:border-accent/40 hover:text-accent transition-colors">
    {label}
  </span>
);

export const ToolTagList = ({ tools }: { tools: string[] }) => (
  <div className="flex flex-wrap gap-1.5">
    {tools.map((t) => (
      <ToolTag key={t} label={t} />
    ))}
  </div>
);
