import { notFound } from "next/navigation";
import { EditorialFeature } from "@/features/photography/editorial-feature";
import { ContentPage } from "@/components/content-page";
import { ActionLink } from "@/components/demo-ui";
import { information } from "@/features/public-content/information";
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = information[slug];
  if (!page) notFound();
  return (
    <>
      <ContentPage label="Public information" title={page.title} description={page.description} />
      {slug === "how-to-apply" && <EditorialFeature photoId="29824666" label="Fashion editorial" />}
      <section className="information-body">
        {page.items && (
          <ol>
            {page.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        )}
        {slug === "how-to-apply" && (
          <ActionLink href="/register">Explore application demo →</ActionLink>
        )}
      </section>
    </>
  );
}
export function generateStaticParams() {
  return Object.keys(information).map((slug) => ({ slug }));
}
