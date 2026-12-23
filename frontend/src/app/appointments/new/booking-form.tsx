"use client";

import { useActionState } from "react";
import type { Agent, Therapy } from "../../../lib/types";
import { bookAppointment, type BookingState } from "../actions";

const initialState: BookingState = {};

export default function BookingForm({
  agents,
  therapies,
}: {
  agents: Agent[];
  therapies: Therapy[];
}) {
  const [state, action, pending] = useActionState(
    bookAppointment,
    initialState,
  );

  return (
    <form action={action} className="form">
      <label>
        Agent
        <select name="agentId" required defaultValue="">
          <option value="" disabled>
            Choose an agent
          </option>
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Therapy
        <select name="therapyId" required defaultValue="">
          <option value="" disabled>
            Choose a therapy
          </option>
          {therapies.map((therapy) => (
            <option key={therapy.id} value={therapy.id}>
              {therapy.name} ({therapy.durationMinutes} min)
            </option>
          ))}
        </select>
      </label>
      <label>
        Date and time
        <input type="datetime-local" name="scheduledAt" required />
      </label>
      {state.error && (
        <p role="alert" className="form-error">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending}>
        {pending ? "Booking…" : "Book appointment"}
      </button>
    </form>
  );
}
