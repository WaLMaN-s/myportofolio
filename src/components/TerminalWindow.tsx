import type { ReactNode } from "react";

type TerminalWindowProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export default function TerminalWindow({
  title,
  children,
  className = "",
}: TerminalWindowProps) {
  return (
    <div
      className={`overflow-hidden rounded-md border border-border bg-card shadow-[0_6px_28px_rgba(0,0,0,0.3)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-background/60 px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2.5 w-1 shrink-0 rounded-[1px] bg-accent"
          />
          <span className="truncate font-mono text-xs text-muted">{title}</span>
        </div>
        <span
          aria-hidden="true"
          className="shrink-0 select-none font-mono text-[10px] tracking-widest text-muted/60"
        >
          [i3]
        </span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}
