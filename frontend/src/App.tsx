import { useEffect, useState, type FormEvent } from 'react';
import { addCandidate, getCandidates, type Candidate } from './services/candidates';

export default function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function loadCandidates() {
    setLoading(true);
    setError('');
    try {
      setCandidates(await getCandidates());
    } catch {
      setError('No se pudo cargar la lista. Verifica que la API esté activa.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadCandidates(); }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || saving) return;
    setSaving(true);
    setError('');
    try {
      await addCandidate(name.trim());
      setName('');
      await loadCandidates();
    } catch {
      setError('No se pudo agregar el candidato. Inténtalo nuevamente.');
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
          <input id="name" value={name} onChange={event => setName(event.target.value)} placeholder="Ej. María" required />
          <button disabled={saving || !name.trim()}>{saving ? 'Agregando…' : 'Agregar'}</button>
        </div>
      </form>
      {error && <p role="alert" className="error">{error} <button type="button" onClick={() => void loadCandidates()}>Recargar lista</button></p>}
      <h2>Candidatos</h2>
      {loading ? <p>Cargando…</p> : candidates.length === 0 ? <p>No hay candidatos.</p> :
        <ul>{candidates.map(candidate => <li key={candidate.id}>{candidate.name}</li>)}</ul>}
    </main>
  );
}
