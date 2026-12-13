const LOCAL_CLIENT_ORIGINS = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
];

const getConfiguredClientOrigins = () =>
  (process.env.CLIENT_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map((origin) => new URL(origin).origin);

export const getAllowedClientOrigins = () =>
  [...new Set([...getConfiguredClientOrigins(), ...LOCAL_CLIENT_ORIGINS])];

export const getStudentInvoiceCallbackUrl = (requestOrigin) => {
  const configuredOrigins = getConfiguredClientOrigins();
  if (requestOrigin && getAllowedClientOrigins().includes(requestOrigin)) {
    return new URL("/student/invoices", requestOrigin).toString();
  }
  if (configuredOrigins.length > 0) {
    return new URL("/student/invoices", configuredOrigins[0]).toString();
  }
  throw new Error("A payment return URL is not configured for this website");
};
