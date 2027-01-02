import { ContentPage } from "@/components/content-page";
import { publicPages } from "@/features/public-content/pages";
import { EditorialFeature } from "@/features/photography/editorial-feature";
import Link from "next/link";
export const metadata = { title: publicPages.about.title };
export default function Page() {
  return (
    <>
      <ContentPage label="Public information" {...publicPages.about} />
      <EditorialFeature photoId="34470393" label="Studio portrait" />
      <section className="editorial-note">
        <h2>Culture in focus</h2>
        <p>Explore the photographic collection of fashion, heritage and places across Africa.</p>
        <Link className="inline-link" href="/culture">
          Explore cultural photography →
        </Link>
      </section>
    </>
  );
}
