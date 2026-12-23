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
    <ul className="list">
      {appointments.map((appointment) => (
        <li key={appointment.id}>
          <Link href={`/appointments/${appointment.id}`}>
            <strong>{formatWhen(appointment.scheduledAt)}</strong>
          </Link>
          <p>
            {appointment.agent.name} · {appointment.therapy.name}
          </p>
        </li>
      ))}
    </ul>
  );
}
