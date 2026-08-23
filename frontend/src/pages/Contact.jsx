import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    }, 1000);
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have a question or need assistance? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Contact info cards */}
          <div className="info-grid mb-6" style={{ marginBottom: '3rem' }}>
            <div className="info-card">
              <div className="info-card-icon"><Mail size={22} /></div>
              <h3>Email</h3>
              <p>Automarket@gmail.com</p>
            </div>
            <div className="info-card">
              <div className="info-card-icon"><Phone size={22} /></div>
              <h3>Phone</h3>
              <p>+91 9860107259</p>
            </div>
            <div className="info-card">
              <div className="info-card-icon"><MapPin size={22} /></div>
              <h3>Location</h3>
              <p>Pune, Maharaastra</p>
            </div>
          </div>

          {/* Contact Form */}
          <div style={{ maxWidth: '560px', margin: '0 auto' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.375rem' }}>Send a Message</h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Fill out the form and we'll get back to you within 24 hours.
              </p>

              {submitted ? (
                <div className="alert alert-success">
                  <CheckCircle size={18} />
                  <span>Thank you! Your message has been sent successfully.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <Input label="Full Name" id="name" required placeholder="John Doe" />
                  <Input label="Email Address" id="email" type="email" required placeholder="john@example.com" icon={Mail} />

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <select id="subject" className="form-input" required>
                      <option value="">Select a topic</option>
                      <option value="buying">Buying a Car</option>
                      <option value="selling">Selling a Car</option>
                      <option value="account">Account Issue</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      id="message"
                      className="form-input"
                      rows="5"
                      required
                      placeholder="How can we help you?"
                      style={{ resize: 'vertical' }}
                    ></textarea>
                  </div>

                  <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                    {loading ? 'Sending...' : <><Send size={16} /> Send Message</>}
                  </Button>
                </form>
              )}

              <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                <Clock size={14} /> Business hours: Mon–Fri, 9AM–6PM IST
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
