/**
 * Normalizes and validates an Indian Driving License number.
 * Standard Sarathi/Parivahan format: SS-RR-YYYY-NNNNNNN (e.g. MH1420110062821).
 */
export const normalizeIndianLicense = (value) => {
  if (value === undefined || value === null) return null;
  const cleaned = String(value).replace(/[\s-]/g, "").toUpperCase();
  return /^[A-Z]{2}\d{2}(?:19|20)\d{2}\d{7}$/.test(cleaned) ? cleaned : null;
};
