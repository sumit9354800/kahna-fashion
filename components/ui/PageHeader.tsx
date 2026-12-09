import type { ReactNode } from "react";
import { FeatherDivider } from "./PeacockFeather";

/** Simple banner header for inner pages. */
export function PageHeader({ title, subtitle }: { title: ReactNode; subtitle?: ReactNode }) {
  return (
    <header className="fabric-bg border-b border-gold/40 py-8 text-center md:py-12">
      <div className="container-kf">
        <h1 className="text-3xl md:text-4xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-2 max-w-2xl text-ink-soft">{subtitle}</p>}
        <FeatherDivider className="mt-4" />
      </div>
    </header>
  );
}
