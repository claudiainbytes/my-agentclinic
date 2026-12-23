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
