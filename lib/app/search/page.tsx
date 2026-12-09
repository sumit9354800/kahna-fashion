import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchResults } from "./SearchResults";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default function SearchPage() {
  return (
    <div className="container-kf py-6">
      <Suspense fallback={<p className="py-10 text-center text-ink-soft">Searching…</p>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
