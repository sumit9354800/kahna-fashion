"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { searchProducts } from "@/lib/products";
import { CollectionView } from "@/components/collection/CollectionView";

export function SearchResults() {
  const q = useSearchParams().get("q") ?? "";
  const results = useMemo(() => searchProducts(q), [q]);
  return (
    <>
      <h1 className="mb-1 text-2xl md:text-3xl">Results for “{q}”</h1>
      <p className="mb-5 text-sm text-ink-soft">{results.length} products found</p>
      {results.length ? (
        <CollectionView key={q} products={results} />
      ) : (
        <div className="card p-8 text-center">
          <p className="text-ink-soft">Nothing found. Try “silk”, “cotton”, “phulkari” or a colour like “red”.</p>
          <Link href="/collections/all" className="btn-primary mt-4">Browse all products</Link>
        </div>
      )}
    </>
  );
}
