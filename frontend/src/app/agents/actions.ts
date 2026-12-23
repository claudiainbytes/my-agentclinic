"use server";

import { redirect } from "next/navigation";
import { ApiError, apiPost } from "../../lib/api";
import type { Agent } from "../../lib/types";

export interface FormState {
  error?: string;
}

export async function createAgent(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = String(formData.get("name") ?? "");
  const description = String(formData.get("description") ?? "");

  try {
    await apiPost<Agent>("/agents", { name, description });
  } catch (err) {
    if (err instanceof ApiError && err.status === 400) {
      return { error: err.message };
    }
    return { error: "Could not save the agent. Please try again." };
  }
  redirect("/agents");
}
