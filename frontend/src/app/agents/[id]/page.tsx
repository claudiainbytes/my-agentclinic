import Link from "next/link";
import { Suspense } from "react";
import AgentDetail from "./agent-detail";

export default function AgentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <section>
      <p>
        <Link href="/agents">← All agents</Link>
      </p>
      <Suspense fallback={<p className="muted">Loading agent…</p>}>
        <AgentDetail params={params} />
      </Suspense>
    </section>
  );
}
