import { Suspense } from "react";
import AgentList from "./agent-list";

export default function AgentsPage() {
  return (
    <section>
      <div className="page-head">
        <h2>Agents</h2>
      </div>
      <Suspense fallback={<p className="muted">Loading agents…</p>}>
        <AgentList />
      </Suspense>
    </section>
  );
}
