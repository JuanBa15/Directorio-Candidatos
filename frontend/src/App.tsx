import { useEffect, useState, type FormEvent } from 'react';
import { addCandidate, getCandidates, type Candidate } from './services/candidates';

export default function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [loaded, setLoaded] = useState(false);

  async function loadCandidates(signal?: AbortSignal) {
    setLoading(true);
    setLoadError('');
    try {
      const result = await getCandidates(signal);
      if (!signal?.aborted) {
        setCandidates(result);
        setLoaded(true);
      }
    } catch {
      if (!signal?.aborted) setLoadError('No se pudo cargar la lista. Verifica que la API esté activa.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void loadCandidates(controller.signal);
    return () => controller.abort();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || name.trim().length > 100 || saving) return;
    setSaving(true);
    setSaveError('');
    try {
      await addCandidate(name.trim());
      setName('');
      await loadCandidates();
    } catch {
      setSaveError('No se pudo agregar el candidato. Inténtalo nuevamente.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="panel">
      <h1>Directorio de candidatos</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Nombre del candidato</label>
        <div className="form-row">
          <input id="name" value={name} onChange={event => setName(event.target.value)} placeholder="Ej. María" maxLength={100} disabled={saving} required />
          <button disabled={saving || !name.trim()}>{saving ? 'Agregando…' : 'Agregar'}</button>
        </div>
        {saveError && <p role="alert" className="error">{saveError}</p>}
      </form>
      <section aria-busy={loading}>
        <h2>Candidatos</h2>
        {loadError && <p role="alert" className="error">{loadError} <button type="button" onClick={() => void loadCandidates()}>Reintentar</button></p>}
        {loading ? <p role="status">Cargando…</p> : loaded && (candidates.length === 0 ? <p>No hay candidatos.</p> :
          <ul>{candidates.map(candidate => <li key={candidate.id}>{candidate.name}</li>)}</ul>)}
      </section>
    </main>
  );
}

