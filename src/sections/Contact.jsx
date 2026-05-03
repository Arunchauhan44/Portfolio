import { useState } from 'react';
import { contactLinks } from '../data';
import useFadeIn from '../hooks/useFadeIn';
import './Contact.css';

export default function Contact() {
  const f0 = useFadeIn(0);
  const f1 = useFadeIn(0.1);
  const f2 = useFadeIn(0.15);
  const f3 = useFadeIn(0.2);
  const f4 = useFadeIn(0.25);

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="section contact">
      <p {...f0} className="section-tag">Connect with me</p>
      <h2 {...f1} className="section-title">Get in touch</h2>
      <p {...f2} className="section-desc">
        Have a project in mind or want to collaborate? I'd love to hear from you!
      </p>

      <div {...f3} className="contact__chips">
        {contactLinks.map((c) => (
          <ContactChip key={c.label} chip={c} />
        ))}
      </div>

      <form {...f4} className="contact__form" onSubmit={handleSubmit}>
        <div className="contact__form-row">
          <input
            className="contact__input"
            type="text"
            placeholder="Your name"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          <input
            className="contact__input"
            type="email"
            placeholder="Your email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <textarea
          className="contact__input contact__textarea"
          placeholder="Your message"
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
        />
        <div className="contact__submit-wrap">
          <button type="submit" className="contact__submit">
            Submit now →
          </button>
        </div>
        {status === 'sent' && (
          <p className="contact__success">✅ Message sent! I'll get back to you soon.</p>
        )}
      </form>
    </section>
  );
}

function ContactChip({ chip }) {
  return (
    <a
      href={chip.href}
      target="_blank"
      rel="noreferrer"
      className="contact-chip"
    >
      <span>{chip.icon}</span>
      <span>{chip.label}</span>
    </a>
  );
}
