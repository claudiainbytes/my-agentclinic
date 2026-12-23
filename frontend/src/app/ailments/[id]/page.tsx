import Link from "next/link";
import { Suspense } from "react";
import AilmentDetail from "./ailment-detail";

export default function AilmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <section>
      <p>
        <Link href="/ailments">← All ailments</Link>
      </p>
      <Suspense fallback={<p className="muted">Loading ailment…</p>}>
        <AilmentDetail params={params} />
      </Suspense>
    </section>
  );
}
