import { useEffect, useState } from 'react';

const filters = [['all', 'All'], ['new', 'New'], ['read', 'Read'], ['done', 'Done']];

export default function Inbox({ call }) {
  const [messages, setMessages] = useState(null);
  const [filter, setFilter] = useState('all');
  const [asking, setAsking] = useState(null); // id of the message waiting for a delete confirmation
  const [problem, setProblem] = useState('');

  useEffect(() => { call('/messages').then(setMessages, (error) => setProblem(error.message)); }, [call]);

  const run = async (action, change) => {
    setProblem('');
    try { await action(); setMessages(change); } catch (error) { setProblem(error.message); }
  };
  const mark = (id, status) =>
    run(() => call(`/messages/${id}`, { method: 'PATCH', body: { status } }), (list) => list.map((m) => (m.id === id ? { ...m, status } : m)));
  const remove = (id) =>
    run(() => call(`/messages/${id}`, { method: 'DELETE' }), (list) => list.filter((m) => m.id !== id));

  if (problem && !messages) return <p className="error" role="alert">{problem}</p>;
  if (!messages) return <p role="status">Loading messages</p>;
  const count = (key) => (key === 'all' ? messages.length : messages.filter((m) => m.status === key).length);
  const shown = messages.filter((m) => filter === 'all' || m.status === filter);

  return (
    <>
      <div className="tabs">
        {filters.map(([key, label]) => <button key={key} className="small-btn" type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label} ({count(key)})</button>)}
      </div>
      {problem && <p className="error" role="alert">{problem}</p>}
      {shown.length === 0 && <p>No messages here yet.</p>}
      <ul className="inbox">
        {shown.map((m) => (
          <li key={m.id} className={m.status}>
            <div className="who"><strong>{m.name}</strong><a href={`mailto:${m.email}`}>{m.email}</a><span>{m.topic}</span><time dateTime={m.createdAt}>{new Date(m.createdAt).toLocaleString()}</time></div>
            <p>{m.body}</p>
            <div className="acts">
              {m.status !== 'read' && <button className="small-btn" type="button" onClick={() => mark(m.id, 'read')}>Mark as read</button>}
              {m.status !== 'done' && <button className="small-btn" type="button" onClick={() => mark(m.id, 'done')}>Mark as done</button>}
              {asking === m.id
                ? <><button className="small-btn danger" type="button" onClick={() => remove(m.id)}>Delete for good</button><button className="small-btn" type="button" onClick={() => setAsking(null)}>Keep</button></>
                : <button className="small-btn" type="button" onClick={() => setAsking(m.id)}>Delete</button>}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
