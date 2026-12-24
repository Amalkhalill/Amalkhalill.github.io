import { useId, useState } from 'react';
import { fromForm, toForm } from './fields.js';

export default function Editor({ item, fields, onSave, onDelete, onClose }) {
  const id = useId();
  const [form, setForm] = useState(() => toForm(fields, item));
  const [errors, setErrors] = useState({});
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState(false);
  const change = (key, value) => setForm((old) => ({ ...old, [key]: value }));

  const run = async (action) => {
    setBusy(true);
    setErrors({});
    setProblem('');
    try {
      await action(); // on success the list closes this form
    } catch (error) {
      setErrors(error.fields || {});
      setProblem(error.message);
      setBusy(false);
    }
  };

  const control = ({ key, type, required, options }) => {
    const props = { id: `${id}-${key}`, value: form[key], required, 'aria-invalid': Boolean(errors[key]), onChange: (e) => change(key, e.target.value) };
    if (type === 'select') return <select {...props}>{options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>;
    if (type === 'text' || type === 'number') return <input {...props} type={type} />;
    return <textarea {...props} rows={type === 'area' ? 3 : 5} />;
  };

  return (
    <form className="form" onSubmit={(event) => { event.preventDefault(); run(() => onSave(fromForm(fields, form))); }}>
      {fields.map((field) => (field.type === 'tick' ? (
        <label key={field.key} className="tick" htmlFor={`${id}-${field.key}`}><input id={`${id}-${field.key}`} type="checkbox" checked={form[field.key]} onChange={(e) => change(field.key, e.target.checked)} />{field.label}</label>
      ) : (
        <label key={field.key} htmlFor={`${id}-${field.key}`}>{field.label}{control(field)}{errors[field.key] && <span className="error">{errors[field.key]}</span>}</label>
      )))}
      {problem && <p className="error" role="alert">{problem}</p>}
      <div className="acts">
        <button className="btn main" type="submit" disabled={busy}>Save</button>
        <button className="small-btn" type="button" onClick={onClose}>Cancel</button>
        {onDelete && (asking
          ? <><button className="small-btn danger" type="button" disabled={busy} onClick={() => run(onDelete)}>Delete for good</button><button className="small-btn" type="button" onClick={() => setAsking(false)}>Keep</button></>
          : <button className="small-btn" type="button" onClick={() => setAsking(true)}>Delete</button>)}
      </div>
    </form>
  );
}
