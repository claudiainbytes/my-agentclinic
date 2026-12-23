import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ApiError, apiGet } from "../../../lib/api";
import type { Appointment } from "../../../lib/types";
import { formatWhen } from "../appointment-list";

export default async function AppointmentDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;

  let appointment: Appointment;
  try {
    appointment = await apiGet<Appointment>(
      `/appointments/${encodeURIComponent(id)}`,
    );
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }

  return (
    <article>
      <h2>Appointment</h2>
      <dl>
        <dt>Agent</dt>
        <dd>
          <Link href={`/agents/${appointment.agent.id}`}>
            {appointment.agent.name}
          </Link>
        </dd>
        <dt>Therapy</dt>
        <dd>
          {appointment.therapy.name} ({appointment.therapy.durationMinutes}{" "}
          min)
        </dd>
        <dt>When</dt>
        <dd>{formatWhen(appointment.scheduledAt)}</dd>
      </dl>
    </article>
  );
}
