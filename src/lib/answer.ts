// Markers the model adds at the end of an answer (see SYSTEM_RULES in claude.ts):
//   [[sources: <document id> (<where>), ...]]  documents the answer relied on; <where> is optional,
//                                               e.g. "סעיף 4.2, עמ' 37"
//   [[no_answer]]                               the documents do not answer the question
// Pure function for unit tests.

const SOURCES = /\[\[\s*sources?\s*:([^\]]*)\]\]/gi;
const NO_ANSWER = /\[\[\s*no[_ ]answer\s*\]\]/gi;
const REF = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:\s*\(([^)]{1,120})\))?/gi;

export type SourceRef = { id: string; where?: string };

export function parseAnswer(raw: string): { content: string; sources: SourceRef[]; sourceIds: string[]; noAnswer: boolean } {
  const refs = new Map<string, string[]>();
  for (const match of raw.matchAll(SOURCES)) {
    for (const ref of match[1].matchAll(REF)) {
      const id = ref[1].toLowerCase();
      const where = ref[2]?.trim();
      const list = refs.get(id) ?? [];
      if (where && !list.includes(where)) list.push(where);
      refs.set(id, list);
    }
  }
  const sources = [...refs].map(([id, where]) => (where.length ? { id, where: where.join("; ") } : { id }));
  const noAnswer = raw.search(NO_ANSWER) >= 0;
  const content = raw.replace(SOURCES, "").replace(NO_ANSWER, "").trim();
  return { content, sources, sourceIds: [...refs.keys()], noAnswer };
}
