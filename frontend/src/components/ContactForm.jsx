import { useRef, useState } from 'react';
import { submitContact } from '../utils/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validateForm() {
    const nextErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName === '') {
      nextErrors.name = 'Name must be filled out.';
    }

    if (trimmedEmail === '') {
      nextErrors.email = 'Email must be filled out.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address (e.g. user@example.com).';
    }

    if (trimmedMessage === '') {
      nextErrors.message = 'Message must be filled out.';
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(nextErrors);

    if (nextErrors.name) nameRef.current?.focus();
    else if (nextErrors.email) emailRef.current?.focus();
    else if (nextErrors.message) messageRef.current?.focus();

    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const res = await submitContact({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });
      setStatus({ type: 'success', text: res.message || 'Message sent successfully!' });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to send message.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      {status.text && (
        <div
          className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'}`}
          role="alert"
        >
          {status.text}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          ref={nameRef}
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`form-control ${errors.name ? 'invalid' : ''}`}
          placeholder="Your full name"
        />
        {errors.name && <p className="error-text">{errors.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          ref={emailRef}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`form-control ${errors.email ? 'invalid' : ''}`}
          placeholder="you@example.com"
        />
        {errors.email && <p className="error-text">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          ref={messageRef}
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          className={`form-control ${errors.message ? 'invalid' : ''}`}
          placeholder="Write your message (at least 10 characters)..."
        />
        {errors.message && <p className="error-text">{errors.message}</p>}
      </div>

      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
