"use client";
import { useEffect, useRef, useState } from "react";
import { categories, filterPhotos, type PhotoCategory } from "./catalog";
import { PhotoImage } from "./photo-image";
export function PhotographyGallery({
  title = "Editorial gallery",
  category = "All",
}: {
  title?: string;
  category?: PhotoCategory | "All";
}) {
  const [selected, setSelected] = useState<PhotoCategory | "All">(category);
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = filterPhotos(selected);
  useEffect(() => {
    const element = dialog.current;
    if (active !== null && element && !element.open) element.showModal();
    if (active === null && element?.open) element.close();
  }, [active]);
  const move = (direction: number) =>
    setActive((i) => (i === null ? null : (i + direction + items.length) % items.length));
  const current = active === null ? undefined : items[active];
  return (
    <section className="photo-gallery" aria-label={title}>
      <div className="section-heading">
        <p className="eyebrow">Photography collection</p>
        <h2>{title}</h2>
      </div>
      <p className="gallery-disclosure">
        Editorial stock photography. The people pictured are not presented as contestants or event
        participants.
      </p>
      <div className="gallery-filters" aria-label="Filter photographs">
        {(["All", ...categories] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={selected === item}
            onClick={() => {
              setSelected(item);
              setActive(null);
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {items.map((item, index) => (
          <button
            type="button"
            className="gallery-card"
            key={item.id}
            onClick={() => setActive(index)}
            aria-label={`Enlarge ${item.title}`}
          >
            <PhotoImage
              photo={item}
              sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
            />
            <span className="gallery-card-caption">
              <small>{item.category}</small>
              <strong>{item.title}</strong>
              <span aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-label="Photograph viewer"
        onClose={() => setActive(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        {current && (
          <>
            <div className="dialog-image">
              <PhotoImage key={current.id} photo={current} sizes="85vw" />
            </div>
            <div className="dialog-caption">
              <div>
                <strong>{current.title}</strong>
                <p>Photo by {current.photographer} / Pexels</p>
              </div>
              <div className="photo-controls">
                <button onClick={() => move(-1)} aria-label="Previous photograph">
                  ←
                </button>
                <button onClick={() => move(1)} aria-label="Next photograph">
                  →
                </button>
                <button onClick={() => setActive(null)} aria-label="Close photograph viewer">
                  ×
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
