import { connection } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:3001";

export type BackendState = "ok" | "down";

export async function getBackendState(
  fetcher: typeof fetch = fetch,
): Promise<BackendState> {
  try {
    const res = await fetcher(`${BACKEND_URL}/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return "down";
    const body = (await res.json()) as { status?: string };
    return body.status === "ok" ? "ok" : "down";
  } catch {
    return "down";
  }
}

export function StatusBadge({ state }: { state: BackendState | "checking" }) {
  const label = {
    ok: "Backend: OK",
    down: "Backend: unavailable",
    checking: "Backend: checking…",
  }[state];
  return (
    <span role="status" data-state={state}>
      {label}
    </span>
  );
}

export default async function BackendStatus() {
  await connection();
  return <StatusBadge state={await getBackendState()} />;
}
