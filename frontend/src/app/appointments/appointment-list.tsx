import Link from "next/link";
import { connection } from "next/server";
import { apiGet } from "../../lib/api";
import type { Appointment } from "../../lib/types";

export function formatWhen(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function AppointmentList() {
  await connection();
  const appointments = await apiGet<Appointment[]>("/appointments");

  if (appointments.length === 0) {
    return <p className="muted">No appointments booked yet.</p>;
  }

  return (
    <div className="cards">
      {appointments.map((appointment) => (
        <article key={appointment.id}>
          <h3>
            <Link href={`/appointments/${appointment.id}`}>
              {formatWhen(appointment.scheduledAt)}
            </Link>
          </h3>
          <p>
            {appointment.agent.name} · {appointment.therapy.name}
          </p>
        </article>
      ))}
    </div>
  );
}
