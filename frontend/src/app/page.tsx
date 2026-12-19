import { Suspense } from "react";
import BackendStatus, { StatusBadge } from "./backend-status";

const navItems = ["Agents", "Ailments", "Therapies", "Appointments"];

export default function Home() {
  return (
    <>
      <header className="header">
        <h1>AgentClinic</h1>
        <nav aria-label="Main">
          <ul className="nav">
            {navItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </nav>
        <div data-testid="backend-status" className="status">
          <Suspense fallback={<StatusBadge state="checking" />}>
            <BackendStatus />
          </Suspense>
        </div>
      </header>
      <main className="main" />
    </>
  );
}
