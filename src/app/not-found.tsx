import Link from "next/link";
export default function NotFound() {
  return (
    <section className="content-page">
      <p className="eyebrow">Page not found</p>
      <h1>Page unavailable</h1>
      <p>The page you requested could not be found.</p>
      <Link className="primary-link" href="/">
        Return home
      </Link>
    </section>
  );
}
