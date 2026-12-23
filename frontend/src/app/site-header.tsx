import Link from "next/link";
import { Suspense } from "react";
import BackendStatus, { StatusBadge } from "./backend-status";

export const navItems = [
  { label: "Agents", href: "/agents" },
  { label: "Ailments", href: "/ailments" },
  { label: "Therapies", href: "/therapies" },
  { label: "Appointments", href: "/appointments" },
];

export default function SiteHeader() {
  return (
    <header className="header">
      <h1>
        <Link href="/">AgentClinic</Link>
      </h1>
      <nav aria-label="Main">
        <ul className="nav">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div data-testid="backend-status" className="status">
        <Suspense fallback={<StatusBadge state="checking" />}>
          <BackendStatus />
        </Suspense>
      </div>
    </header>
  );
}
