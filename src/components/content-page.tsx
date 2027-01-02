import Link from "next/link";
export function ContentPage({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="content-page">
      <p className="eyebrow">
        <span className="gold-line" />
        {label}
      </p>
      <h1>{title}</h1>
      <p>{description}</p>
      <nav className="content-nav" aria-label="Related information">
        {title !== "How to apply" && <Link href="/how-to-apply">Application guidance →</Link>}
        {title !== "Frequently asked questions" && (
          <Link href="/faq">Frequently asked questions →</Link>
        )}
      </nav>
    </section>
  );
}
