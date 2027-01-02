import { ContentPage } from "@/components/content-page";
import { EditorialFeature } from "@/features/photography/editorial-feature";
import { PhotographyGallery } from "@/features/photography/gallery";
export const metadata = { title: "Fashion editorial" };
export default function Page() {
  return (
    <>
      <ContentPage
        label="Fashion"
        title="Contemporary African fashion"
        description="Explore editorial photography celebrating patterned textiles, expressive silhouettes and contemporary styling."
      />
      <EditorialFeature photoId="28649427" label="Fashion editorial" />
      <PhotographyGallery title="Fashion collection" category="Fashion" />
    </>
  );
}
