export type Candidate = { id: number; name: string };

const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export class ApiUnavailableError extends Error {}

async function request(path: string, options?: RequestInit): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(`${apiUrl}${path}`, options);
  } catch (error) {
    if (options?.signal?.aborted) throw error;
    throw new ApiUnavailableError('El sistema no se encuentra disponible ahora.');
  }
  if (response.status >= 500) throw new ApiUnavailableError('El sistema no se encuentra disponible ahora.');
  if (!response.ok) throw new Error('La solicitud no pudo completarse.');
  return response;
}

export async function getCandidates(signal?: AbortSignal): Promise<Candidate[]> {
  return (await request('/candidates', { signal })).json();
}

export async function addCandidate(name: string): Promise<void> {
  await request('/candidates', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
}
