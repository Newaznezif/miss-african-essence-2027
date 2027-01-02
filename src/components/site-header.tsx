"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Event", href: "/event" },
  { label: "Culture", href: "/culture" },
  { label: "FAQ", href: "/faq" },
];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const workspace = ["/portal", "/admin", "/scanner"].some(
    (path) => pathname === path || pathname.startsWith(path + "/"),
  );
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label="Miss African Essence 2027 home"
        >
          <span className="brand-mark" aria-hidden="true">
            ✳
          </span>
          <span>
            Miss African
            <br />
            <strong>Essence 2027</strong>
          </span>
        </Link>
        {workspace ? (
          <Link href="/" className="header-return">
            Public website <span aria-hidden="true">↗</span>
          </Link>
        ) : (
          <>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? "Close menu" : "Menu"}
            </button>
            <nav
              id="site-nav"
              className={open ? "site-nav is-open" : "site-nav"}
              aria-label="Main navigation"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/login" className="nav-portal" onClick={() => setOpen(false)}>
                Portal
              </Link>
              <Link href="/how-to-apply" className="nav-apply" onClick={() => setOpen(false)}>
                Explore participation
              </Link>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
