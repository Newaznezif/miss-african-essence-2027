import { photos } from "./catalog";
import { PhotoImage } from "./photo-image";
export function EditorialFeature({ photoId, label }: { photoId: string; label: string }) {
  const photo = photos.find((item) => item.id === photoId);
  if (!photo) return null;
  return (
    <figure className="editorial-feature">
      <PhotoImage photo={photo} sizes="(max-width: 760px) 100vw, 55vw" />
      <figcaption>
        <span>{label} · Editorial stock photograph</span>
        <span>Photo by {photo.photographer} / Pexels</span>
      </figcaption>
    </figure>
  );
}
