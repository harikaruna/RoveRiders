/**
 * Normalizes and validates an Indian 10-digit mobile number.
 * Accepts 10 digits starting with 6-9, optionally prefixed with +91, 91, or 0.
 * Returns the normalized 10-digit string if valid, or null otherwise.
 */
export const normalizeIndianPhone = (value) => {
  if (value === undefined || value === null) return null;
  const cleaned = String(value).replace(/[\s\-()]/g, "");
  const match = cleaned.match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
};
