import { useEffect, useState, type FormEvent } from 'react';
import { addCandidate, ApiUnavailableError, getCandidates, type Candidate } from './services/candidates';
import { validateName } from './services/validateName';

export default function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [name, setName] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [requestError, setRequestError] = useState('');
  const [loaded, setLoaded] = useState(false);

  async function loadCandidates(signal?: AbortSignal) {
    setLoading(true);
    setRequestError('');
    try {
      const result = await getCandidates(signal);
      if (!signal?.aborted) {
        setCandidates(result);
        setLoaded(true);
        setUnavailable(false);
      }
    } catch (error) {
      if (!signal?.aborted) {
        if (error instanceof ApiUnavailableError) setUnavailable(true);
        else setRequestError('No se pudo cargar la lista.');
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void loadCandidates(controller.signal);
    return () => controller.abort();
  }, []);

  function updateName(value: string) {
    if (value.normalize('NFC').length > 50) {
      setFieldError('El nombre admite un máximo de 50 caracteres.');
      return;
    }
    if (!/^[\p{L}\p{M} ]*$/u.test(value)) {
      setFieldError('Solo se permiten letras y espacios.');
      return;
    }
    setName(value);
    setFieldError('');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const error = validateName(name);
    if (error) { setFieldError(error); return; }
    if (fieldError || saving || unavailable) return;
    setSaving(true);
    setRequestError('');
    try {
      await addCandidate(name.normalize('NFC').trim());
      setName('');
      await loadCandidates();
    } catch (error) {
      if (error instanceof ApiUnavailableError) setUnavailable(true);
      else setRequestError('No se pudo agregar el candidato.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="panel">
      <h1>Directorio de candidatos</h1>
      {unavailable && <p role="alert" className="error">El sistema no se encuentra disponible ahora.{' '}
        <button type="button" disabled={loading} onClick={() => void loadCandidates()}>Reintentar</button>
      </p>}
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Nombre del candidato</label>
        <div className="form-row">
          <input id="name" value={name} onChange={event => updateName(event.target.value)}
            placeholder="Ej. María López" maxLength={50} disabled={saving} required
            aria-invalid={!!fieldError} aria-describedby={fieldError ? 'name-error' : undefined} />
          <button disabled={saving || unavailable || !!fieldError || !name.trim()}>{saving ? 'Agregando…' : 'Agregar'}</button>
        </div>
        {fieldError && <p id="name-error" role="alert" className="error">{fieldError}</p>}
      </form>
      {requestError && <p role="alert" className="error">{requestError}</p>}
      <section aria-busy={loading}>
        <h2>Candidatos</h2>
        {loading ? <p role="status">Cargando…</p> : loaded && (candidates.length === 0 ? <p>No hay candidatos.</p> :
          <ul>{candidates.map(candidate => <li key={candidate.id}>{candidate.name}</li>)}</ul>)}
        {requestError && !unavailable && <button type="button" onClick={() => void loadCandidates()}>Recargar lista</button>}
      </section>
    </main>
  );
}
