"use server";

import { redirect } from "next/navigation";
import { ApiError, apiPost } from "../../lib/api";
import type { Appointment } from "../../lib/types";

export interface BookingState {
  error?: string;
}

export async function bookAppointment(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const agentId = Number(formData.get("agentId"));
  const therapyId = Number(formData.get("therapyId"));
  const when = String(formData.get("scheduledAt") ?? "");

  if (!when) {
    return { error: "Please choose a date and time." };
  }
  const date = new Date(when);
  if (Number.isNaN(date.getTime())) {
    return { error: "Please choose a valid date and time." };
  }

  let appointment: Appointment;
  try {
    appointment = await apiPost<Appointment>("/appointments", {
      agentId,
      therapyId,
      scheduledAt: date.toISOString(),
    });
  } catch (err) {
    if (err instanceof ApiError && err.status === 400) {
      return { error: err.message };
    }
    return { error: "Could not book the appointment. Please try again." };
  }
  redirect(`/appointments/${appointment.id}`);
}
