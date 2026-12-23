import { Suspense } from "react";
import TherapyList from "./therapy-list";

export default function TherapiesPage() {
  return (
    <section>
      <h2>Therapies</h2>
      <Suspense fallback={<p className="muted">Loading therapies…</p>}>
        <TherapyList />
      </Suspense>
    </section>
  );
}
