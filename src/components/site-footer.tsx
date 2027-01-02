import Link from "next/link";
export function SiteFooter() {
  const groups = [
    {
      title: "Explore",
      links: [
        ["About", "/about"],
        ["Event", "/event"],
        ["Culture", "/culture"],
        ["Fashion", "/fashion"],
        ["Delegates", "/delegates"],
        ["News", "/news"],
      ],
    },
    {
      title: "Participation",
      links: [
        ["Eligibility", "/eligibility"],
        ["How to apply", "/how-to-apply"],
        ["Registration preview", "/register"],
        ["Portal preview", "/login"],
      ],
    },
    {
      title: "Information",
      links: [
        ["FAQ", "/faq"],
        ["Contact", "/contact"],
        ["Privacy", "/privacy"],
        ["Terms", "/terms"],
      ],
    },
  ];
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="eyebrow">Miss African Essence 2027</p>
          <p>Culture, identity and expression.</p>
          <p>Event details awaiting confirmation.</p>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h2>{g.title}</h2>
            <nav aria-label={g.title}>
              {g.links.map(([label, href]) => (
                <Link href={href} key={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>
      <div className="footer-bottom">Frontend demonstration · No live applications</div>
    </footer>
  );
}
