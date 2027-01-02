import { ContentPage } from "@/components/content-page";
import { publicPages } from "@/features/public-content/pages";
import { EditorialFeature } from "@/features/photography/editorial-feature";
export const metadata = { title: publicPages.event.title };
export default function Page() {
  return (
    <>
      <ContentPage label="Public information" {...publicPages.event} />
      <EditorialFeature photoId="28818713" label="Sossusvlei, Namibia" />
      <p className="editorial-note">
        Landscape photography is editorial and does not indicate the event location.
      </p>
    </>
  );
}
