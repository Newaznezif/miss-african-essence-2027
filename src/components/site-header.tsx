"use client";
import Link from "next/link";
import { useState } from "react";
const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Event", href: "/event" },
  { label: "FAQ", href: "/faq" },
  { label: "Apply", href: "/how-to-apply" },
  { label: "Portal", href: "/login" },
];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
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
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          className={open ? "site-nav is-open" : "site-nav"}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
