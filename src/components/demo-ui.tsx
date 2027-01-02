"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import type { ApplicationStatus } from "@/features/demo/data";
export function ActionLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link className={secondary ? "action secondary" : "action"} href={href}>
      {children}
    </Link>
  );
}
export function Badge({ status }: { status: ApplicationStatus }) {
  return (
    <span className={`status status-${status.toLowerCase().replaceAll(" ", "-")}`}>{status}</span>
  );
}
export function DemoBanner() {
  return (
    <div className="demo-banner">
      Demo workspace · Fictional data only · Changes last until refresh
    </div>
  );
}
export function Dialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && dialog && !dialog.open) dialog.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} className="demo-dialog" onClose={onClose} aria-label={title}>
      <h2>{title}</h2>
      {children}
      <button className="text-action" onClick={onClose}>
        Close
      </button>
    </dialog>
  );
}
export function Empty({ children }: { children: ReactNode }) {
  return <div className="empty-state">{children}</div>;
}
export function Workspace({
  area,
  children,
}: {
  area: "portal" | "admin" | "scanner";
  children: ReactNode;
}) {
  const links =
    area === "portal"
      ? [
          ["Overview", "/portal"],
          ["Application", "/portal/application"],
          ["Profile", "/portal/profile"],
          ["Notifications", "/portal/notifications"],
          ["Settings", "/portal/settings"],
        ]
      : area === "admin"
        ? [
            ["Overview", "/admin"],
            ["Applications", "/admin/applications"],
            ["Reports", "/admin/reports"],
            ["Notifications", "/admin/notifications"],
            ["Settings", "/admin/settings"],
            ["Check-in", "/scanner"],
          ]
        : [
            ["Scanner", "/scanner"],
            ["History", "/scanner/history"],
            ["Administration", "/admin"],
          ];
  const pathname = usePathname();
  const title =
    area === "portal" ? "Participant" : area === "admin" ? "Administration" : "Event operations";
  const current =
    links.find(
      ([, href]) =>
        pathname === href ||
        (href !== "/portal" &&
          href !== "/admin" &&
          href !== "/scanner" &&
          pathname.startsWith(href + "/")),
    )?.[0] ?? "Overview";
  const navigation = (
    <nav aria-label="Workspace navigation">
      {links.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
  return (
    <div className="workspace">
      <aside className="workspace-nav">
        <p className="eyebrow">{title}</p>
        {navigation}
        <Link href="/" className="back-site">
          ← Public website
        </Link>
      </aside>
      <div className="workspace-main">
        <details className="workspace-mobile-nav">
          <summary>
            <span>{title}</span>
            <strong>{current} ▾</strong>
          </summary>
          {navigation}
        </details>
        <DemoBanner />
        {children}
      </div>
    </div>
  );
}
