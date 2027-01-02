import { ContentPage } from "@/components/content-page";
import { publicPages } from "@/features/public-content/pages";
export const metadata = { title: "FAQ" };
export default function Page() {
  const questions = [
    ["When and where is the event?", "The date and venue are awaiting confirmation."],
    [
      "Is registration open?",
      "Registration is not available in this phase. The registration preview lets you explore the sample experience.",
    ],
    [
      "Who can participate?",
      "Eligibility criteria are awaiting organizer approval. Confirmed requirements will appear on the eligibility page.",
    ],
    [
      "How does the application preview work?",
      "Open the participation guidance to explore the fictional application journey. No application is submitted to a server.",
    ],
  ];
  return (
    <>
      <ContentPage label="Public information" {...publicPages.faq} />
      <section className="faq-list" aria-label="Common questions">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
