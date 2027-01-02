"use client";
import Image from "next/image";
import { useState } from "react";
import type { EditorialPhoto } from "./catalog";
export function PhotoImage({
  photo,
  sizes,
  preload = false,
  className = "",
}: {
  photo: EditorialPhoto;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <div className={`photo-frame ${className} ${loaded ? "is-loaded" : ""}`}>
      {failed ? (
        <div className="photo-fallback" role="img" aria-label={photo.alt}>
          <span>Photograph unavailable</span>
        </div>
      ) : (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          preload={preload}
          style={{ objectPosition: photo.position ?? "center" }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
