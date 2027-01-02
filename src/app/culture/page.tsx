import Link from "next/link";
import { ContentPage } from "@/components/content-page";
import { EditorialFeature } from "@/features/photography/editorial-feature";
import { PhotographyGallery } from "@/features/photography/gallery";
export const metadata = { title: "African culture" };
export default function Page() {
  return (
    <>
      <ContentPage
        label="Culture"
        title="African cultural expression"
        description="Explore a visual collection of portraits, architecture and landscapes inspired by the continent’s diverse cultural expressions."
      />
      <EditorialFeature photoId="13811611" label="Marrakesh, Morocco" />
      <div className="editorial-note">
        <h2>Culture through the lens</h2>
        <p>
          From architectural detail to personal style, these photographs offer a glimpse of
          different places and creative traditions.
        </p>
        <Link className="inline-link" href="/fashion">
          Explore fashion photography →
        </Link>
      </div>
      <PhotographyGallery title="Culture and place" category="Heritage" />
    </>
  );
}
