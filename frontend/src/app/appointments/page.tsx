import Link from "next/link";
import { Suspense } from "react";
import AppointmentList from "./appointment-list";

export default function AppointmentsPage() {
  return (
    <section>
      <div className="page-head">
        <h2>Appointments</h2>
        <Link role="button" href="/appointments/new">
          Book appointment
        </Link>
      </div>
      <Suspense fallback={<p className="muted">Loading appointments…</p>}>
        <AppointmentList />
      </Suspense>
    </section>
  );
}
