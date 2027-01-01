"use client";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="content-page">
      <p className="eyebrow">Something went wrong</p>
      <h1>Unable to load this page</h1>
      <p>Please try again.</p>
      <button className="primary-link" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
