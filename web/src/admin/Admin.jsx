import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { api } from '../lib/api.js';
import { settings } from '../lib/site.js';
import Collection from './Collection.jsx';
import Inbox from './Inbox.jsx';
import Login from './Login.jsx';
import { collections } from './fields.js';

const KEY = 'portfolio-admin';
const saved = () => { try { return sessionStorage.getItem(KEY) || ''; } catch { return ''; } };
const tabs = [['messages', 'Messages'], ['projects', 'Projects'], ['skills', 'Skills'], ['certificates', 'Certificates']];

export default function Admin() {
  const [token, setToken] = useState(saved);
  const [tab, setTab] = useState('messages');

  useEffect(() => {
    try { if (token) sessionStorage.setItem(KEY, token); else sessionStorage.removeItem(KEY); } catch { /* private mode */ }
  }, [token]);

  // Every admin call carries the login. An expired login goes back to the password screen.
  const call = useCallback(async (path, options) => {
    try {
      return await api(`/admin${path}`, { ...options, token });
    } catch (error) {
      if (error.status === 401) setToken('');
      throw error;
    }
  }, [token]);

  if (!settings.apiUrl) {
    return <main className="admin"><title>Portfolio admin</title><h1>Portfolio admin</h1><p>This page starts working when the backend address is in config.js.</p><Link to="/">Back to the site</Link></main>;
  }
  if (!token) return <Login onLogin={setToken} />;

  return (
    <main className="admin">
      <title>Portfolio admin</title>
      <div className="admin-top">
        <h1>Portfolio admin</h1>
        <div className="acts"><Link className="small-btn" to="/">View site</Link><button className="small-btn" type="button" onClick={() => setToken('')}>Log out</button></div>
      </div>
      <nav className="tabs" aria-label="Admin">
        {tabs.map(([key, label]) => <button key={key} className="small-btn" type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>{label}</button>)}
      </nav>
      {tab === 'messages' ? <Inbox call={call} /> : <Collection key={tab} name={tab} {...collections[tab]} call={call} />}
    </main>
  );
}
