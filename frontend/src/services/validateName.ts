export function validateName(value: unknown): string | null {
  if (typeof value !== 'string') return 'El nombre es obligatorio.';
  const normalized = value.normalize('NFC');
  if (normalized.length > 50) return 'El nombre admite un máximo de 50 caracteres.';
  const name = normalized.trim();
  if (!name) return 'El nombre es obligatorio.';
  if (!/^(?:\p{L}\p{M}*| )+$/u.test(normalized)) return 'Solo se permiten letras y espacios.';
  return null;
}

