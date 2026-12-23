import Link from "next/link";
import { Suspense } from "react";
import AppointmentDetail from "./appointment-detail";

export default function AppointmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <section>
      <p>
        <Link href="/appointments">← All appointments</Link>
      </p>
      <Suspense fallback={<p className="muted">Loading appointment…</p>}>
        <AppointmentDetail params={params} />
      </Suspense>
    </section>
  );
}
