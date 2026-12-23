export interface Agent {
  id: number;
  name: string;
  description: string;
  createdAt: string;
}

export interface Ailment {
  id: number;
  name: string;
  description: string;
}

export interface AgentWithAilments extends Agent {
  ailments: Ailment[];
}

export interface Therapy {
  id: number;
  name: string;
  description: string;
  durationMinutes: number;
}

export interface TherapyWithAilments extends Therapy {
  ailments: Ailment[];
}

export interface AilmentWithTherapies extends Ailment {
  therapies: Therapy[];
}

export interface Appointment {
  id: number;
  scheduledAt: string;
  createdAt: string;
  agent: Pick<Agent, "id" | "name">;
  therapy: Pick<Therapy, "id" | "name" | "durationMinutes">;
}
