import { ContentPage } from "@/components/content-page";
import { publicPages } from "@/features/public-content/pages";
export const metadata = { title: "FAQ" };
export default function Page() {
  return (
    <>
      <ContentPage label="Public information" {...publicPages.faq} />
      <section className="details-section">
        <div className="detail-card">
          <h2>When and where is the event?</h2>
          <p>The date and venue are awaiting confirmation.</p>
        </div>
        <div className="detail-card">
          <h2>Is registration open?</h2>
          <p>Registration is not available in this phase.</p>
        </div>
      </section>
    </>
  );
}
