import { API_BASE } from './config';

// NOTE: We include credentials so browser will send cookies (PHP session) to the backend.
// Make sure your PHP endpoints send appropriate CORS headers when the frontend origin differs
// e.g. in PHP add:
// header('Access-Control-Allow-Origin: http://localhost:3000');
// header('Access-Control-Allow-Credentials: true');
// and for preflight requests also allow methods/headers.
async function request(path, opts = {}) {
  const url = `${API_BASE}/${path}`;
  const fetchOpts = { credentials: 'include', ...opts };
  try {
    const res = await fetch(url, fetchOpts);
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = text; }
    if (!res.ok) {
      // return structured error
      return { error: data || `HTTP ${res.status}` };
    }
    return data;
  } catch (err) {
    // Network error (server down, CORS, etc.)
    return { error: 'Network error: ' + (err && err.message ? err.message : 'Failed to fetch') };
  }
}

export async function login(email, password) {
  const body = new URLSearchParams();
  body.append('email', email);
  body.append('password', password);
  return request('auth_login.php', { method: 'POST', body });
}

export async function register(email, password, name) {
  const body = new URLSearchParams();
  body.append('email', email);
  body.append('password', password);
  body.append('name', name);
  return request('auth_register.php', { method: 'POST', body });
}

export async function submitFeedback(formData) {
  // formData: { name, email, message }
  const body = new URLSearchParams();
  Object.entries(formData).forEach(([k,v]) => body.append(k, v));
  return request('feedback_submit.php', { method: 'POST', body });
}

export async function saveOrder(order) {
  return request('order_save.php', { method: 'POST', body: JSON.stringify(order), headers: { 'Content-Type': 'application/json' } });
}

export default { login, register, submitFeedback, saveOrder };
