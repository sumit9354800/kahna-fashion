"use client";
/**
 * next/image wrapper with a branded fallback. If a photo URL fails
 * (e.g. a removed Unsplash photo), shows a fabric-pattern tile with the
 * peacock motif instead of a broken image.
 */
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { img } from "@/data/images";
import { PeacockFeather } from "./PeacockFeather";

type Props = Omit<ImageProps, "src"> & { src: string; fallbackLabel?: string };

export function SmartImage({ src, alt, fallbackLabel, className, ...rest }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`fabric-bg absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center ${className ?? ""}`} role="img" aria-label={alt}>
        <PeacockFeather className="h-12 w-6 opacity-80" />
        {fallbackLabel && <span className="line-clamp-2 font-heading text-sm text-maroon">{fallbackLabel}</span>}
      </div>
    );
  }
  return <Image src={img(src)} alt={alt} className={className} onError={() => setFailed(true)} {...rest} />;
}
