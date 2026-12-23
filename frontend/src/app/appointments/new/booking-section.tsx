import { connection } from "next/server";
import { apiGet } from "../../../lib/api";
import type { Agent, Therapy } from "../../../lib/types";
import BookingForm from "./booking-form";

export default async function BookingSection() {
  await connection();
  const [agents, therapies] = await Promise.all([
    apiGet<Agent[]>("/agents"),
    apiGet<Therapy[]>("/therapies"),
  ]);
  return <BookingForm agents={agents} therapies={therapies} />;
}
