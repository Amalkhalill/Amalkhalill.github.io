import { useState } from 'react';
import { Link } from 'react-router';
import { api } from '../lib/api.js';

export default function Login({ onLogin }) {
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setProblem('');
    try {
      onLogin((await api('/admin/login', { method: 'POST', body: { password } })).token);
    } catch (error) {
      setProblem(error.message);
      setBusy(false);
    }
  };

  return (
    <main className="admin login">
      <title>Portfolio admin</title>
      <form className="form" onSubmit={submit}>
        <h1>Portfolio admin</h1>
        <label htmlFor="admin-password">Password<input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        {problem && <p className="error" role="alert">{problem}</p>}
        <button className="btn main" type="submit" disabled={busy}>{busy ? 'Logging in, this can take a minute' : 'Log in'}</button>
        <Link to="/">Back to the site</Link>
      </form>
    </main>
  );
}
