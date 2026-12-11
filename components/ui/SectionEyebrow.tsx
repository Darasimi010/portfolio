import type { ReactNode } from "react";

export default function SectionEyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-emerald-700 dark:text-emerald-400 ${className}`}
    >
      <span aria-hidden="true" className="h-px w-7 shrink-0 bg-emerald-500" />
      {children}
    </p>
  );
}
