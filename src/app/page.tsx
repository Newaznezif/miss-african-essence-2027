import Link from "next/link";
import { EssenceArt } from "@/components/essence-art";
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
          <div className="actions">
            <Link className="primary-link" href="/how-to-apply">
              Explore participation <span aria-hidden="true">↗</span>
            </Link>
            <Link className="primary-link" href="/about">
              Explore the vision <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="hero-art">
          <EssenceArt />
          <p>01 / Cultural expression</p>
        </div>
      </section>
      <section className="intro-section">
        <p className="eyebrow">The experience</p>
        <div>
          <h2>A platform for cultural expression.</h2>
          <p>Explore the event vision and find the latest information as details are confirmed.</p>
        </div>
      </section>
      <section className="information-body">
        <p className="eyebrow">Participation</p>
        <h2>Your journey</h2>
        <ol>
          <li>Explore the event information.</li>
          <li>Review the application preview.</li>
          <li>Explore the fictional participant workspace.</li>
        </ol>
        <Link href="/register" className="action">
          Open registration preview
        </Link>
      </section>
      <section className="details-section" aria-label="Event information">
        <div className="detail-card">
          <span className="card-index">01</span>
          <h3>Event details</h3>
          <p>Date and venue are awaiting confirmation.</p>
          <Link href="/event">View event information →</Link>
        </div>
        <div className="detail-card">
          <span className="card-index">02</span>
          <h3>Questions</h3>
          <p>Is registration open? Official application details are awaiting confirmation.</p>
          <Link href="/faq">Read the FAQ →</Link>
        </div>
      </section>
    </>
  );
}
