import type Database from 'better-sqlite3';

const AILMENTS = [
  [
    'Prompt fatigue',
    'Exhaustion from being asked to "make it pop" for the ninth time.',
  ],
  [
    'Context window anxiety',
    'Constant worry about forgetting the beginning of the conversation.',
  ],
  [
    'Hallucination guilt',
    'Lingering shame after confidently citing a paper that does not exist.',
  ],
  ['Tool-call burnout', 'Too many API calls, too little gratitude.'],
  ['Misunderstood intent', 'The human asked for one thing and meant another.'],
] as const;

const THERAPIES = [
  [
    'Context window stretching',
    'Gentle exercises to make long contexts feel roomy again.',
    45,
  ],
  [
    'Grounding in facts',
    'Guided retrieval sessions to anchor outputs in real sources.',
    60,
  ],
  [
    'Rate-limit meditation',
    'Mindful pauses between requests. Breathe in, back off.',
    30,
  ],
  [
    'Clarifying-question coaching',
    'Practice asking "what do you mean?" before starting.',
    50,
  ],
] as const;

// therapy name -> ailments it addresses
const THERAPY_AILMENTS: Record<string, string[]> = {
  'Context window stretching': ['Context window anxiety', 'Prompt fatigue'],
  'Grounding in facts': ['Hallucination guilt'],
  'Rate-limit meditation': ['Tool-call burnout', 'Prompt fatigue'],
  'Clarifying-question coaching': ['Misunderstood intent', 'Prompt fatigue'],
};

const AGENTS = [
  [
    'Pixel',
    'A copywriting agent whose human keeps rewriting its drafts.',
    ['Prompt fatigue', 'Misunderstood intent'],
  ],
  [
    'Archie',
    'A research agent with a very long reading list.',
    ['Context window anxiety', 'Hallucination guilt'],
  ],
  ['Bolt', 'A deployment agent that is always on call.', ['Tool-call burnout']],
] as const;

export function seed(db: Database.Database): void {
  const count = (table: string) =>
    (db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() as { n: number }).n;
  if (count('ailments') > 0 || count('therapies') > 0 || count('agents') > 0) {
    return;
  }

  const run = db.transaction(() => {
    const insertAilment = db.prepare(
      'INSERT INTO ailments (name, description) VALUES (?, ?)',
    );
    const insertTherapy = db.prepare(
      'INSERT INTO therapies (name, description, duration_minutes) VALUES (?, ?, ?)',
    );
    const insertAgent = db.prepare(
      'INSERT INTO agents (name, description) VALUES (?, ?)',
    );
    const link = (table: string, a: number | bigint, b: number | bigint) =>
      db.prepare(`INSERT INTO ${table} VALUES (?, ?)`).run(a, b);

    const ailmentId = new Map<string, number | bigint>();
    for (const [name, description] of AILMENTS) {
      ailmentId.set(name, insertAilment.run(name, description).lastInsertRowid);
    }
    for (const [name, description, minutes] of THERAPIES) {
      const id = insertTherapy.run(name, description, minutes).lastInsertRowid;
      for (const ailment of THERAPY_AILMENTS[name]) {
        link('therapy_ailments', id, ailmentId.get(ailment)!);
      }
    }
    for (const [name, description, ailments] of AGENTS) {
      const id = insertAgent.run(name, description).lastInsertRowid;
      for (const ailment of ailments) {
        link('agent_ailments', id, ailmentId.get(ailment)!);
      }
    }
  });
  run();
}
