"use client";

import { useActionState } from "react";
import { createAgent, type FormState } from "../actions";

const initialState: FormState = {};

export default function AgentForm() {
  const [state, action, pending] = useActionState(createAgent, initialState);

  return (
    <form action={action} className="form">
      <label>
        Name
        <input name="name" required maxLength={100} />
      </label>
      <label>
        Description
        <textarea name="description" rows={3} maxLength={500} />
      </label>
      {state.error && (
        <p role="alert" className="form-error">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Add agent"}
      </button>
    </form>
  );
}
