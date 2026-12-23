import { Suspense } from "react";
import AilmentList from "./ailment-list";

export default function AilmentsPage() {
  return (
    <section>
      <h2>Ailments</h2>
      <Suspense fallback={<p className="muted">Loading ailments…</p>}>
        <AilmentList />
      </Suspense>
    </section>
  );
}
