import Link from "next/link";
import type { ReactNode } from "react";
import { FeatherDivider } from "./PeacockFeather";

export function SectionHeading({ title, subtitle, href, linkLabel = "View all", center = true }: { title: ReactNode; subtitle?: ReactNode; href?: string; linkLabel?: ReactNode; center?: boolean }) {
  return (
    <div className={`mb-6 md:mb-8 ${center ? "text-center" : ""}`}>
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-ink-soft md:text-base">{subtitle}</p>}
      <FeatherDivider className="mt-3" />
      {href && (
        <Link href={href} className="mt-2 inline-block text-sm font-semibold text-peacock underline-offset-4 hover:underline">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
