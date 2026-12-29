import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  addCandidate,
  ApiUnavailableError,
  getCandidates,
  type Candidate,
} from "./services/candidates";
import { isNameInputAllowed, validateName } from "@directorio/validation";

export default function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [name, setName] = useState("");
  const [touched, setTouched] = useState(false);
  const [rejectedInput, setRejectedInput] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [loaded, setLoaded] = useState(false);

  const loadCandidates = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setLoadError("");
    try {
      const result = await getCandidates(signal);
      if (signal?.aborted) return;
      setCandidates(result);
      setLoaded(true);
      setUnavailable(false);
    } catch (error) {
      if (signal?.aborted) return;
      setUnavailable(error instanceof ApiUnavailableError);
      if (!(error instanceof ApiUnavailableError)) {
        setLoadError("No se pudo cargar la lista.");
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadCandidates(controller.signal);
    return () => controller.abort();
  }, [loadCandidates]);

  const fieldError = rejectedInput ? "Solo se permiten letras y espacios." : touched ? validateName(name) : null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRejectedInput(false);
    setTouched(true);
    if (validateName(name) || !loaded || loading || saving || unavailable) return;
    setSaving(true);
    setSaveError("");
    try {
      await addCandidate(name.normalize("NFC").trim());
      setName("");
      setTouched(false);
      await loadCandidates();
    } catch (error) {
      if (error instanceof ApiUnavailableError) setUnavailable(true);
      else setSaveError("No se pudo agregar el candidato.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="panel">
      <h1>Directorio de candidatos</h1>
      {unavailable && (
        <p role="alert" className="error">
          El sistema no se encuentra disponible ahora.{" "}
          <button type="button" disabled={loading || saving} onClick={() => void loadCandidates()}>
            Reintentar
          </button>
        </p>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Nombre del candidato</label>
        <div className="form-row">
          <input
            id="name"
            value={name}
            onChange={(event) => {
              const value = event.target.value;
              if (!isNameInputAllowed(value)) {
                setRejectedInput(true);
                return;
              }
              setRejectedInput(false);
              setName(value);
              setTouched(true);
              setSaveError("");
            }}
            onBlur={() => setTouched(true)}
            placeholder="Ej. María López"
            maxLength={50}
            disabled={saving}
            required
            aria-invalid={!!fieldError}
            aria-describedby={fieldError ? "name-error" : undefined}
          />
          <button type="submit" disabled={saving || loading || !loaded || unavailable || !!validateName(name)}>
            {saving ? "Agregando…" : "Agregar"}
          </button>
        </div>
        {fieldError && <p id="name-error" role="alert" className="error">{fieldError}</p>}
        {saveError && <p role="alert" className="error">{saveError}</p>}
      </form>
      <section aria-busy={loading}>
        <h2>Candidatos</h2>
        {loadError && (
          <p role="alert" className="error">
            {loadError}{" "}
            <button type="button" disabled={loading || saving} onClick={() => void loadCandidates()}>
              Reintentar
            </button>
          </p>
        )}
        {loading ? <p role="status">Cargando…</p> : loaded && (
          candidates.length === 0 ? <p>No hay candidatos.</p> :
          <ul>{candidates.map((candidate) => <li key={candidate.id}>{candidate.name}</li>)}</ul>
        )}
      </section>
    </main>
  );
}
