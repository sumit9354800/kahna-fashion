import Link from "next/link";
import { PeacockFeather } from "@/components/ui/PeacockFeather";

export default function NotFound() {
  return (
    <div className="container-kf flex flex-col items-center py-20 text-center">
      <PeacockFeather className="h-24 w-12 -rotate-12" />
      <p className="mt-4 font-heading text-6xl font-bold text-gold-dark">404</p>
      <h1 className="mt-2 text-3xl">Oho! This page has gone missing</h1>
      <p className="mt-2 max-w-md text-ink-soft">Like a dupatta in a wedding rush – it must be here somewhere. Let&apos;s get you back to the sarees.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/collections/all" className="btn-outline">Browse collection</Link>
      </div>
    </div>
  );
}
