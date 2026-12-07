'use client';
import { FormEvent, useState } from 'react';
import { ArrowUpRight, LoaderCircle } from 'lucide-react';
export function ContactForm() {
  const [status, setStatus] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus('');
    const form = event.currentTarget; const data = new FormData(form);
    try { const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: data.get('name'), email: data.get('email'), message: data.get('message') }) }); const result = await response.json(); setStatus(result.message || result.error || 'Something went wrong.'); if (response.ok) form.reset(); }
    catch { setStatus('Could not send right now. Please email directly.'); }
    finally { setBusy(false); }
  }
  return <form className="contact-form" onSubmit={submit}><div className="form-row"><label>Your name<input name="name" placeholder="How should I call you?" required maxLength={100}/></label><label>Your email<input name="email" type="email" placeholder="you@example.com" required maxLength={200}/></label></div><label>Your message<textarea name="message" placeholder="Tell me a little about your idea..." required rows={3} maxLength={5000}/></label><div className="form-submit-row"><button className="button button-light" type="submit" disabled={busy}>{busy ? 'Sending...' : 'Send a message'} {busy ? <LoaderCircle className="spin" size={15}/> : <ArrowUpRight size={16}/>}</button><span role="status">{status}</span></div></form>;
}
