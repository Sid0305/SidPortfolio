import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';
import confetti from 'canvas-confetti';
import { personalDetails } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (err) {
        // Fallback silently if confetti script fails
      }
    }, 800);
  };

  return (
    <section id="contact" className="section-padding contact-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">
            <MessageSquare size={14} />
            Let's Connect
          </span>
          <h2 className="section-title">
            Get In <span className="text-gradient">Touch</span>
          </h2>
        </div>

        <div className="contact-grid">
          {/* Contact Information Cards Left */}
          <div className="contact-info-col">
            <h3 className="info-heading">Let's discuss your next backend project!</h3>
            <p className="info-subtext">
              I am open to full-time backend opportunities, microservices engineering roles, and enterprise Java development. Feel free to reach out via email or connect on LinkedIn!
            </p>

            <div className="contact-cards-list">
              <div className="contact-info-card glass-card">
                <div className="icon-box email-box">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="card-label">Email Address</span>
                  <a href={`mailto:${personalDetails.email}`} className="card-value">
                    {personalDetails.email}
                  </a>
                </div>
              </div>

              <div className="contact-info-card glass-card">
                <div className="icon-box phone-box">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="card-label">Phone / WhatsApp</span>
                  <a href={`tel:${personalDetails.phone}`} className="card-value">
                    {personalDetails.phone}
                  </a>
                </div>
              </div>

              <div className="contact-info-card glass-card">
                <div className="icon-box location-box">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="card-label">Location</span>
                  <span className="card-value-text">{personalDetails.location}</span>
                </div>
              </div>
            </div>

            {/* Social Connect Links */}
            <div className="contact-socials-box">
              <span className="socials-label">Follow & Connect</span>
              <div className="socials-row">
                <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" className="social-pill">
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" className="social-pill">
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                </a>
                <a href={personalDetails.twitter} target="_blank" rel="noopener noreferrer" className="social-pill">
                  <TwitterIcon size={16} />
                  <span>Twitter</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Form Right */}
          <div className="contact-form-col glass-card">
            {submitted ? (
              <div className="success-state">
                <div className="success-icon-wrapper">
                  <CheckCircle size={48} className="success-icon" />
                </div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out, {formData.name}. I will get back to you promptly at {formData.email}.</p>
                <button 
                  className="btn btn-primary" 
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h3 className="form-title">Send a Message</h3>

                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="e.g. rahul@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="e.g. Java Backend Engineer Opportunity"
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    placeholder="Hi Siddharth, I saw your portfolio and would like to discuss..."
                    value={formData.message}
                    onChange={handleChange}
                    className="form-input form-textarea"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full submit-btn" disabled={loading}>
                  {loading ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          position: relative;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: flex-start;
        }

        .info-heading {
          font-size: 1.6rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.85rem;
          line-height: 1.3;
        }

        .info-subtext {
          font-size: 0.95rem;
          color: #9ca3af;
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .contact-cards-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .contact-info-card {
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1.15rem;
          background: rgba(17, 24, 39, 0.7);
        }

        .icon-box {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .email-box { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .phone-box { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
        .location-box { background: rgba(139, 92, 246, 0.1); color: #8b5cf6; }

        .card-label {
          font-size: 0.75rem;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: block;
          margin-bottom: 0.15rem;
        }

        .card-value {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .card-value:hover {
          color: #10b981;
        }

        .card-value-text {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
        }

        .contact-socials-box {
          background: rgba(17, 24, 39, 0.5);
          padding: 1.25rem;
          border-radius: 10px;
          border: 1px solid var(--border-color);
        }

        .socials-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
          display: block;
          margin-bottom: 0.75rem;
        }

        .socials-row {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .social-pill {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.85rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          border-radius: 9999px;
          color: var(--text-main);
          font-size: 0.85rem;
          text-decoration: none;
          transition: var(--transition);
        }

        .social-pill:hover {
          border-color: #10b981;
          color: #10b981;
          background: rgba(16, 185, 129, 0.1);
        }

        /* Form Col */
        .contact-form-col {
          padding: 2.25rem;
          background: rgba(17, 24, 39, 0.8);
          backdrop-filter: blur(12px);
        }

        .form-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1.5rem;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .form-group label {
          font-size: 0.85rem;
          font-weight: 500;
          color: #d1d5db;
        }

        .form-input {
          width: 100%;
          background: rgba(11, 15, 23, 0.8);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          color: #ffffff;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          transition: var(--transition);
        }

        .form-input:focus {
          outline: none;
          border-color: #10b981;
          box-shadow: 0 0 12px rgba(16, 185, 129, 0.25);
        }

        .form-textarea {
          resize: vertical;
        }

        .submit-btn {
          margin-top: 0.5rem;
        }

        .success-state {
          text-align: center;
          padding: 3rem 1rem;
        }

        .success-icon-wrapper {
          width: 70px;
          height: 70px;
          margin: 0 auto 1.25rem;
          border-radius: 50%;
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .success-state h3 {
          font-size: 1.4rem;
          color: #ffffff;
          margin-bottom: 0.5rem;
        }

        .success-state p {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-bottom: 1.75rem;
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
