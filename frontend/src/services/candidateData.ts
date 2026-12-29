export type Candidate = { id: number; name: string };

export function parseCandidates(value: unknown): Candidate[] {
  if (!Array.isArray(value)) throw new Error("Respuesta de candidatos inválida.");
  return value.map((item: unknown) => {
    if (
      typeof item !== "object" || item === null ||
      !("id" in item) || !Number.isSafeInteger(item.id) ||
      typeof item.id !== "number" || item.id <= 0 ||
      !("name" in item) || typeof item.name !== "string" || !item.name.trim()
    ) throw new Error("Respuesta de candidatos inválida.");
    return { id: item.id, name: item.name };
  });
}
