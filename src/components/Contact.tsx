import { useState, type FormEvent } from 'react';
import { profile } from '../data/portfolio';
import { SectionHeading } from './fx';

// Paste the ID from formspree.io (the part after /f/). The form stays hidden until you do.
const FORM_ID = 'maejakzg';

const field = 'w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-bone placeholder:text-smoke';

export default function Contact() {
  const [copied, setCopied] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied('Copied ✓');
    } catch {
      setCopied('Copy failed, select the address');
    }
    window.setTimeout(() => setCopied(''), 2500);
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="py-20">
      <SectionHeading kicker="Cast a role" title="Contact Me" />
      <div className="gutter max-w-2xl space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="select-all text-bone">{profile.email}</span>
          <button type="button" onClick={copy} aria-live="polite" className="rounded-md bg-bone px-4 py-2 text-sm font-bold text-ink">
            {copied || 'Copy email'}
          </button>
        </div>
        {FORM_ID && (
          <form onSubmit={send} className="space-y-3">
            <input className={field} name="name" placeholder="Your name" aria-label="Your name" required />
            <input className={field} name="email" type="email" placeholder="Your email" aria-label="Your email" required />
            <textarea className={field} name="message" rows={4} placeholder="Message" aria-label="Message" required />
            <button type="submit" disabled={status === 'sending'} className="rounded-md bg-bone px-6 py-3 font-bold text-ink disabled:opacity-50">
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" className="text-sm text-mist">
              {status === 'sent' && 'Message sent. Thank you!'}
              {status === 'error' && 'Could not send. Please email me directly.'}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
