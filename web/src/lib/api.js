import { settings } from './site.js';

const base = settings.apiUrl.replace(/\/+$/, '');

// One place for every call to the backend. Throws an Error with a readable message.
export async function api(path, { method = 'GET', body, token } = {}) {
  let response;
  try {
    response = await fetch(`${base}/api${path}`, {
      method,
      headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(90_000), // a sleeping free server needs about a minute to wake up
    });
  } catch {
    throw new Error('The server could not be reached. Please try again in a minute.');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'Something went wrong');
    error.status = response.status;
    error.fields = data.fields || {};
    throw error;
  }
  return data;
}
