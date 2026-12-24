import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import Editor from './Editor.jsx';

// List, add, edit and delete for projects, skills and certificates.
export default function Collection({ name, one, title, empty, fields, call }) {
  const [items, setItems] = useState(null);
  const [open, setOpen] = useState(null); // an id, or "new"
  const [problem, setProblem] = useState('');

  useEffect(() => { call(`/${name}`).then(setItems, (error) => setProblem(error.message)); }, [call, name]);

  const save = async (item, body) => {
    const saved = item.id
      ? await call(`/${name}/${item.id}`, { method: 'PUT', body })
      : await call(`/${name}`, { method: 'POST', body });
    setItems((list) => [...list.filter((x) => x.id !== saved.id), saved].sort((a, b) => a.order - b.order));
    setOpen(null);
  };
  const remove = async (item) => {
    await call(`/${name}/${item.id}`, { method: 'DELETE' });
    setItems((list) => list.filter((x) => x.id !== item.id));
    setOpen(null);
  };
  const editor = (item) => <Editor item={item} fields={fields} onSave={(body) => save(item, body)} onDelete={item.id ? () => remove(item) : null} onClose={() => setOpen(null)} />;

  if (problem) return <p className="error" role="alert">{problem}</p>;
  if (!items) return <p role="status">Loading</p>;
  return (
    <>
      {open === 'new' ? editor(empty) : <button className="btn main" type="button" onClick={() => setOpen('new')}><Plus size={19} aria-hidden="true" />Add a {one}</button>}
      <ul className="rows">
        {items.map((item) => (
          <li key={item.id}>
            {open === item.id ? editor(item) : (
              <div className="row"><strong>{title(item)}</strong>{item.visible === false && <span>Hidden</span>}<button className="small-btn" type="button" aria-label={`Edit ${title(item)}`} onClick={() => setOpen(item.id)}>Edit</button></div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
