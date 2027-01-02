import Link from "next/link";
import { FeaturedPhotography } from "@/features/photography/featured";
import { PhotographyGallery } from "@/features/photography/gallery";
export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="gold-line" />
            The 2027 edition
          </p>
          <h1>
            Miss African
            <br />
            <em>Essence</em>
          </h1>
          <p className="hero-description">
            A contemporary celebration of African culture, identity and expression.
          </p>
          <div className="actions hero-actions">
            <Link className="primary-link" href="/how-to-apply">
              Explore participation <span aria-hidden="true">↗</span>
            </Link>
            <Link className="inline-link" href="/about">
              Discover the vision <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <FeaturedPhotography />
      </section>
      <section className="intro-section">
        <p className="eyebrow">The experience</p>
        <div>
          <h2>A platform for cultural expression.</h2>
          <p>
            Discover the vision, explore the participation journey and find information as details
            are confirmed.
          </p>
        </div>
      </section>
      <section className="home-journey" aria-labelledby="journey-heading">
        <div className="section-heading">
          <p className="eyebrow">Participation</p>
          <h2 id="journey-heading">Your journey</h2>
        </div>
        <div className="journey-grid">
          {[
            [
              "01",
              "Explore the event",
              "Learn about the vision and what is currently known.",
              "/event",
            ],
            [
              "02",
              "Read the guidance",
              "Review the application instructions and pending details.",
              "/how-to-apply",
            ],
            [
              "03",
              "Preview the journey",
              "Explore the fictional registration and portal experience.",
              "/register",
            ],
          ].map(([index, title, description, href]) => (
            <Link className="journey-card" key={index} href={href}>
              <span className="card-index">{index} /</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="card-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>
      <PhotographyGallery title="The editorial collection" />
      <section className="details-section" aria-label="Event information">
        <div className="detail-card">
          <span className="card-index">Information</span>
          <h3>Event details</h3>
          <p>Date and venue are awaiting confirmation.</p>
          <Link href="/event">View event information →</Link>
        </div>
        <div className="detail-card">
          <span className="card-index">Support</span>
          <h3>Questions</h3>
          <p>Find answers about participation and the preview.</p>
          <Link href="/faq">Read the FAQ →</Link>
        </div>
      </section>
    </>
  );
}
