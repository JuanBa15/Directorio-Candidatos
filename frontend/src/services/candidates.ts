export type Candidate = { id: number; name: string };

const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export async function getCandidates(signal?: AbortSignal): Promise<Candidate[]> {
  const response = await fetch(`${apiUrl}/candidates`, { signal });
  if (!response.ok) throw new Error('No se pudo cargar la lista.');
  return response.json();
}

export async function addCandidate(name: string): Promise<void> {
  const response = await fetch(`${apiUrl}/candidates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new Error('No se pudo agregar el candidato.');
}
