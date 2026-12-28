import Link from "next/link";
import { Suspense } from "react";
import BackendStatus, { StatusBadge } from "./backend-status";
import ThemeToggle from "./theme-toggle";

export const navItems = [
  { label: "Agents", href: "/agents" },
  { label: "Ailments", href: "/ailments" },
  { label: "Therapies", href: "/therapies" },
  { label: "Appointments", href: "/appointments" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="container" aria-label="Main">
        <ul>
          <li>
            <h1>
              <Link href="/">AgentClinic</Link>
            </h1>
          </li>
        </ul>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <div className="header-tools">
          <ThemeToggle />
          <div data-testid="backend-status" className="status">
            <Suspense fallback={<StatusBadge state="checking" />}>
              <BackendStatus />
            </Suspense>
          </div>
        </div>
      </nav>
    </header>
  );
}
