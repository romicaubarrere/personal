// WEB-083: opt in only after a real Formspree form has been configured.
export function feedbackEndpoint(value) {
  const endpoint = typeof value === 'string' ? value.trim() : '';
  return /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint) ? endpoint : null;
}
