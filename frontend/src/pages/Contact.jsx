import { useEffect } from 'react';
import ContactForm from '../components/ContactForm';
import { updatePageMeta } from '../utils/seo';

export default function Contact() {
  useEffect(() => {
    updatePageMeta({
      title: 'Contact',
      description: 'Send a message using our JavaScript-validated contact form backed by PHP and MySQL.',
    });
  }, []);

  return (
    <div className="container">
      <h1 style={{ marginBottom: '0.5rem' }}>Contact</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
        Have a question? Fill out the form below. Client-side JavaScript validates your input
        before PHP saves it to MySQL.
      </p>
      <ContactForm />
    </div>
  );
}
