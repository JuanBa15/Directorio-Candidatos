/**
 * @param {string} value
 * @returns {boolean}
 */
export function isNameInputAllowed(value) {
  return /^(?:\p{L}\p{M}*| )*$/u.test(value.normalize("NFC"));
}

/**
 * @param {unknown} value
 * @returns {string | null}
 */
export function validateName(value) {
  if (typeof value !== "string") return "El nombre es obligatorio.";

  const normalized = value.normalize("NFC");
  if (normalized.length > 50) return "El nombre admite un máximo de 50 caracteres.";

  if (!normalized.trim()) return "El nombre es obligatorio.";
  if (!isNameInputAllowed(normalized)) return "Solo se permiten letras y espacios.";
  return null;
}
