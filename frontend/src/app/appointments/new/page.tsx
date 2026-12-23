import { Suspense } from "react";
import BookingSection from "./booking-section";

export const metadata = { title: "Book appointment · AgentClinic" };

export default function NewAppointmentPage() {
  return (
    <section>
      <h2>Book an appointment</h2>
      <Suspense fallback={<p className="muted">Loading…</p>}>
        <BookingSection />
      </Suspense>
    </section>
  );
}
