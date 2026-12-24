import { useState } from 'react';
import { api } from '../lib/api.js';
import { sendMessage } from '../lib/sendMessage.js';
import { settings } from '../lib/site.js';

const topics = ['React website', 'Backend or API', 'Complete web app', 'Fix or new feature', 'Job or interview', 'Something else'];
const empty = { name: '', email: '', topic: topics[0], body: '', website: '' };

const check = (form) => {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (form.body.trim().length < 10) errors.body = 'Please write at least 10 characters.';
  return errors;
};

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle, sending, sent
  const [problem, setProblem] = useState('');

  const field = (id) => ({
    id: `contact-${id}`,
    value: form[id],
    onChange: (event) => setForm({ ...form, [id]: event.target.value }),
    'aria-invalid': Boolean(errors[id]),
    'aria-describedby': errors[id] ? `error-${id}` : undefined,
  });
  const error = (id) => errors[id] && <span className="error" id={`error-${id}`}>{errors[id]}</span>;

  const send = async (event) => {
    event.preventDefault();
    const found = check(form);
    setErrors(found);
    setProblem('');
    const first = Object.keys(found)[0];
    if (first) { document.getElementById(`contact-${first}`).focus(); return; }
    setState('sending');
    try {
          if (!settings.preview) await sendMessage(form);
      setForm(empty);
      setState('sent');
    } catch (failure) {
      setErrors(failure.fields || {});
      setProblem(failure.message);
      setState('idle');
    }
  };

  if (state === 'sent') {
    return (
      <div className="form sent" role="status">
        <h3>{settings.preview ? 'This is a preview' : 'Your message is sent'}</h3>
        <p>{settings.preview ? 'Nothing was sent. The form starts working when the backend is live.' : 'Thank you. I will reply to your email.'}</p>
        <button className="btn main" type="button" onClick={() => setState('idle')}>Write another message</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={send} noValidate>
      <div className="pair">
        <label htmlFor="contact-name">Name<input {...field('name')} autoComplete="name" maxLength={80} />{error('name')}</label>
        <label htmlFor="contact-email">Email<input {...field('email')} type="email" autoComplete="email" maxLength={120} />{error('email')}</label>
      </div>
      <label htmlFor="contact-topic">What is it about?<select {...field('topic')}>{topics.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
      <label htmlFor="contact-body">Message<textarea {...field('body')} rows={5} maxLength={3000} />{error('body')}</label>
      <div className="trap" aria-hidden="true"><label htmlFor="contact-website">Website<input {...field('website')} tabIndex={-1} autoComplete="off" /></label></div>
      {problem && <p className="error" role="alert">{problem}</p>}
      <button className="btn main" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending, this can take a minute' : 'Send message'}</button>
    </form>
  );
}
