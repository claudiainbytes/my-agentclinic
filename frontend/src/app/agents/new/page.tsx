import AgentForm from "./agent-form";

export const metadata = { title: "Add agent · AgentClinic" };

export default function NewAgentPage() {
  return (
    <section>
      <h2>Add an agent</h2>
      <AgentForm />
    </section>
  );
}
