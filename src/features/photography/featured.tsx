"use client";
import { useEffect, useState } from "react";
import { featuredPhotos } from "./catalog";
import { PhotoImage } from "./photo-image";
export function FeaturedPhotography() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!playing || hovered || focused || reducedMotion) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % featuredPhotos.length), 9000);
    return () => window.clearInterval(timer);
  }, [playing, hovered, focused, reducedMotion]);
  const move = (direction: number) =>
    setIndex((i) => (i + direction + featuredPhotos.length) % featuredPhotos.length);
  return (
    <section
      className="featured-photo"
      aria-label="Featured editorial photography"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <PhotoImage
        key={featuredPhotos[index].id}
        photo={featuredPhotos[index]}
        sizes="(max-width: 760px) 100vw, 48vw"
        preload={index === 0}
      />
      <div className="featured-caption">
        <div>
          <span>Stock editorial · {featuredPhotos[index].photographer} / Pexels</span>
          <strong>{featuredPhotos[index].title}</strong>
        </div>
        <div className="photo-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous photograph">
            ←
          </button>
          <span aria-live={playing ? "off" : "polite"}>
            {index + 1} / {featuredPhotos.length}
          </span>
          <button type="button" onClick={() => move(1)} aria-label="Next photograph">
            →
          </button>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Pause rotation" : "Resume rotation"}
            >
              {playing ? "Ⅱ" : "▶"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
