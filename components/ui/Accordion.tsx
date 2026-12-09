"use client";
import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

export function AccordionItem({ title, children, defaultOpen = false }: { title: ReactNode; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-gold/40">
      <h3 className="font-body text-base text-ink">
        <button
          type="button"
          className="flex min-h-[52px] w-full items-center justify-between gap-3 py-3 text-left font-semibold"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
        >
          {title}
          <ChevronDown className={`h-5 w-5 shrink-0 text-maroon transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      </h3>
      <div id={id} hidden={!open} className="pb-4 text-sm text-ink-soft md:text-base">
        {children}
      </div>
    </div>
  );
}
