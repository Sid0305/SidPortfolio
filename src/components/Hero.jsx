import React, { useState } from 'react';
import { 
  Mail, 
  ArrowRight, 
  Terminal, 
  Check, 
  Copy,
  Sparkles,
  Code2,
  Cpu,
  Layers
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalDetails } from '../data/portfolioData';

const Hero = ({ onOpenResume, onOpenTerminal }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalDetails.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Hero Content Left */}
          <div className="hero-content">
            <div className="badge-wrapper">
              <span className="hero-badge">
                <span className="status-pulse"></span>
                <span>Available for Java Backend Roles</span>
              </span>
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="highlight-name">Siddharth <span className="surname">Bharti</span></span>
            </h1>

            <h2 className="hero-role">
              {personalDetails.role}
            </h2>

            <p className="hero-description">
              {personalDetails.tagline}
            </p>

            {/* Action Buttons */}
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary hero-btn">
                <span>View Projects</span>
                <ArrowRight size={18} />
              </a>

              <button className="btn btn-terminal hero-btn" onClick={onOpenTerminal}>
                <Terminal size={18} />
                <span>Launch CLI Console</span>
              </button>

              <button className="btn btn-outline hero-btn copy-email-btn" onClick={copyEmail}>
                {copied ? <Check size={18} className="text-emerald" /> : <Copy size={18} />}
                <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
            </div>

            {/* Social Links (Twitter Removed) */}
            <div className="hero-socials">
              <span className="socials-title">Connect:</span>
              <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" className="social-icon" title="GitHub Profile">
                <GithubIcon size={20} />
              </a>
              <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" title="LinkedIn Profile">
                <LinkedinIcon size={20} />
              </a>
              <a href={`mailto:${personalDetails.email}`} className="social-icon" title="Send Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Hero Graphic Right (Interactive Tech Orbit Card) */}
          <div className="hero-visual">
            <div className="avatar-wrapper">
              <div className="glow-ring"></div>
              
              <div className="avatar-card">
                <div className="avatar-avatar">
                  <div className="avatar-placeholder">
                    <span className="avatar-initials">SB</span>
                    <span className="avatar-title">Java & Microservices</span>
                    <span className="avatar-sub">Developer</span>
                  </div>
                </div>

                {/* Floating Tech Badges around portrait */}
                <div className="tech-orbit orbit-1" title="Java 17/21 Core & OOP">
                  <span className="orbit-badge java-badge">☕ Java 21</span>
                </div>
                <div className="tech-orbit orbit-2" title="Spring Boot Microservices">
                  <span className="orbit-badge spring-badge">🍃 Spring Boot</span>
                </div>
                <div className="tech-orbit orbit-3" title="MySQL & PostgreSQL DB">
                  <span className="orbit-badge db-badge">🐬 SQL / ORM</span>
                </div>
                <div className="tech-orbit orbit-4" title="Microservices Architecture">
                  <span className="orbit-badge ms-badge">⚙️ Microservices</span>
                </div>
                <div className="tech-orbit orbit-5" title="Apache Kafka Event Streaming">
                  <span className="orbit-badge kafka-badge">📡 Apache Kafka</span>
                </div>
                <div className="tech-orbit orbit-6" title="Docker & Kubernetes Observability">
                  <span className="orbit-badge docker-badge">🐳 Docker / ELK</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Bar */}
        <div className="stats-bar">
          {personalDetails.stats.map((stat, idx) => (
            <div className="stat-card glass-card" key={idx}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: 8rem;
          padding-bottom: 4rem;
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 3rem;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 500;
          padding: 0.45rem 1.15rem;
          border-radius: 9999px;
          border: 1px solid rgba(16, 185, 129, 0.3);
          margin-bottom: 1.25rem;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 900;
          line-height: 1.1;
          color: #ffffff;
          margin-bottom: 1rem;
          letter-spacing: -0.03em;
        }

        .highlight-name {
          color: #ffffff;
        }

        .highlight-name .surname {
          color: #10b981;
          text-shadow: 0 0 25px rgba(16, 185, 129, 0.4);
        }

        .hero-role {
          font-size: 1.3rem;
          color: var(--text-muted);
          font-weight: 500;
          margin-bottom: 1.25rem;
          font-family: var(--font-mono);
        }

        .hero-description {
          font-size: 1.1rem;
          color: #94a3b8;
          max-width: 580px;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .hero-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
        }

        .hero-btn {
          padding: 0.85rem 1.5rem;
          font-size: 0.95rem;
        }

        .hero-socials {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .socials-title {
          font-size: 0.85rem;
          color: var(--text-dim);
          font-family: var(--font-mono);
        }

        .social-icon {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
          text-decoration: none;
        }

        .social-icon:hover {
          color: #10b981;
          border-color: rgba(16, 185, 129, 0.4);
          background: rgba(16, 185, 129, 0.12);
          transform: translateY(-3px);
        }

        /* Avatar Visual & Floating Orbits */
        .hero-visual {
          display: flex;
          justify-content: center;
          position: relative;
        }

        .avatar-wrapper {
          position: relative;
          width: 320px;
          height: 320px;
        }

        .glow-ring {
          position: absolute;
          inset: -20px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, rgba(59, 130, 246, 0.15) 50%, transparent 70%);
          filter: blur(22px);
          animation: pulseGlow 4s infinite ease-in-out;
        }

        .avatar-card {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: linear-gradient(145deg, #111827, #070a11);
          border: 2px solid rgba(16, 185, 129, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.8);
        }

        .avatar-avatar {
          width: 260px;
          height: 260px;
          border-radius: 50%;
          background: radial-gradient(circle, #1e293b 0%, #070a11 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
        }

        .avatar-placeholder {
          text-align: center;
        }

        .avatar-initials {
          font-size: 4.25rem;
          font-weight: 900;
          color: #10b981;
          display: block;
          line-height: 1;
          letter-spacing: -2px;
          text-shadow: 0 0 30px rgba(16, 185, 129, 0.5);
        }

        .avatar-title {
          font-size: 0.8rem;
          color: #e2e8f0;
          font-family: var(--font-mono);
          margin-top: 0.5rem;
          display: block;
          font-weight: 600;
        }

        .avatar-sub {
          font-size: 0.7rem;
          color: #10b981;
          font-family: var(--font-mono);
          display: block;
        }

        /* Floating Orbit Badges */
        .tech-orbit {
          position: absolute;
          z-index: 10;
          animation: float 4s ease-in-out infinite;
        }

        .orbit-badge {
          background: rgba(11, 15, 23, 0.92);
          border: 1px solid var(--border-color);
          padding: 0.45rem 0.9rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 600;
          color: #ffffff;
          box-shadow: 0 10px 25px rgba(0,0,0,0.7);
          backdrop-filter: blur(10px);
          white-space: nowrap;
          display: block;
          transition: transform 0.2s ease;
        }

        .orbit-badge:hover {
          transform: scale(1.08);
        }

        .orbit-1 { top: -12px; left: 28%; animation-delay: 0s; }
        .orbit-2 { top: 22%; right: -28px; animation-delay: 0.7s; }
        .orbit-3 { bottom: 18%; right: -22px; animation-delay: 1.4s; }
        .orbit-4 { bottom: -18px; left: 28%; animation-delay: 2.1s; }
        .orbit-5 { bottom: 22%; left: -35px; animation-delay: 2.8s; }
        .orbit-6 { top: 18%; left: -28px; animation-delay: 3.5s; }

        .java-badge { border-color: rgba(245, 158, 11, 0.5); }
        .spring-badge { border-color: rgba(16, 185, 129, 0.5); }
        .db-badge { border-color: rgba(59, 130, 246, 0.5); }
        .ms-badge { border-color: rgba(139, 92, 246, 0.5); }
        .kafka-badge { border-color: rgba(236, 72, 153, 0.5); }
        .docker-badge { border-color: rgba(6, 182, 212, 0.5); }

        /* Stats Bar */
        .stats-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-top: 5rem;
        }

        .stat-card {
          padding: 1.5rem;
          text-align: center;
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(12px);
        }

        .stat-value {
          display: block;
          font-size: 2.35rem;
          font-weight: 900;
          color: #10b981;
          line-height: 1;
          margin-bottom: 0.5rem;
          font-family: var(--font-mono);
          text-shadow: 0 0 15px rgba(16, 185, 129, 0.3);
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .text-emerald { color: #10b981; }

        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-content {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-title {
            font-size: 2.75rem;
          }
          .hero-actions {
            justify-content: center;
          }
          .stats-bar {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
        }

        @media (max-width: 576px) {
          .hero-title {
            font-size: 2.25rem;
          }
          .avatar-wrapper {
            width: 250px;
            height: 250px;
          }
          .avatar-avatar {
            width: 200px;
            height: 200px;
          }
          .orbit-badge {
            font-size: 0.7rem;
            padding: 0.3rem 0.6rem;
          }
          .stats-bar {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
