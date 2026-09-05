import React, { useState } from 'react';
import { User, CheckCircle2, FileText, Target, MapPin, Mail, Phone, Copy, Check, Code } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

const About = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalDetails.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="section-padding about-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">
            <User size={14} />
            Background & Focus
          </span>
          <h2 className="section-title">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        <div className="about-grid">
          {/* Left Column: Image / Profile Showcase Card */}
          <div className="about-visual glass-card">
            <div className="about-profile-card">
              <div className="profile-icon-box">
                <span className="profile-avatar-large">SB</span>
              </div>
              <h3 className="profile-name">{personalDetails.name}</h3>
              <p className="profile-role">Java Backend & Microservices Engineer</p>

              <div className="profile-details-list">
                <div className="detail-item">
                  <MapPin size={16} className="detail-icon" />
                  <span>{personalDetails.location}</span>
                </div>
                <div className="detail-item">
                  <Mail size={16} className="detail-icon" />
                  <span>{personalDetails.email}</span>
                </div>
                <div className="detail-item">
                  <Phone size={16} className="detail-icon" />
                  <span>{personalDetails.phone}</span>
                </div>
              </div>

              <div className="about-cta-buttons">
                <button 
                  className="btn btn-primary w-full"
                  onClick={onOpenResume}
                >
                  <FileText size={18} />
                  <span>Download Resume</span>
                </button>

                <button 
                  className="btn btn-outline w-full copy-btn-about"
                  onClick={copyEmail}
                >
                  {copied ? <Check size={18} className="text-emerald" /> : <Copy size={18} />}
                  <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Focus */}
          <div className="about-content">
            <h3 className="about-heading">
              Backend Developer specializing in <span className="highlight-text">Java, Spring Boot & Distributed Systems</span>
            </h3>

            <p className="about-bio">
              {personalDetails.aboutSummary}
            </p>

            <p className="about-bio-secondary">
              My background includes designing layered REST APIs, integrating official ABHA healthcare gateways, building event streaming pipelines with Apache Kafka, and orchestrating full-stack observability using ELK Stack, Zipkin, Prometheus, and Grafana.
            </p>

            {/* Career Focus Highlights */}
            <div className="career-focus-wrapper">
              <h4 className="focus-title">
                <Target size={18} className="focus-icon" />
                Core Engineering Competencies
              </h4>

              <div className="focus-grid">
                {personalDetails.careerFocus.map((item, idx) => (
                  <div className="focus-item" key={idx}>
                    <CheckCircle2 size={16} className="check-icon" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* GitHub Live Developer Activity Badge */}
        <div className="github-stats-container glass-card">
          <div className="github-stats-header">
            <div className="stats-title-group">
              <Code size={20} className="text-emerald" />
              <h3>GitHub Engineering Activity & Metrics</h3>
            </div>
            <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" className="github-profile-link">
              @Sid0305 on GitHub ↗
            </a>
          </div>

          <div className="stats-widgets-grid">
            <img 
              src="https://github-readme-stats.vercel.app/api?username=Sid0305&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0d1117" 
              alt="Siddharth Bharti GitHub Stats" 
              className="github-stat-img"
              loading="lazy"
            />
            <img 
              src="https://github-readme-streak-stats.herokuapp.com/?user=Sid0305&theme=tokyonight&hide_border=true&background=0d1117" 
              alt="Siddharth Bharti GitHub Streak" 
              className="github-stat-img"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          position: relative;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 2.5rem;
          align-items: flex-start;
          margin-bottom: 3rem;
        }

        .about-visual {
          padding: 2rem;
          text-align: center;
          background: rgba(17, 24, 39, 0.8);
          border: 1px solid var(--border-color);
        }

        .profile-icon-box {
          width: 100px;
          height: 100px;
          margin: 0 auto 1.25rem;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.25), rgba(59, 130, 246, 0.25));
          border: 2px solid #10b981;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 30px rgba(16, 185, 129, 0.35);
        }

        .profile-avatar-large {
          font-size: 2.25rem;
          font-weight: 900;
          color: #10b981;
        }

        .profile-name {
          font-size: 1.4rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 0.25rem;
        }

        .profile-role {
          font-size: 0.85rem;
          color: #10b981;
          font-family: var(--font-mono);
          margin-bottom: 1.5rem;
        }

        .profile-details-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          text-align: left;
          background: rgba(7, 10, 17, 0.7);
          padding: 1.15rem;
          border-radius: 10px;
          border: 1px solid var(--border-color);
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .detail-icon {
          color: #10b981;
          flex-shrink: 0;
        }

        .about-cta-buttons {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .about-heading {
          font-size: 1.75rem;
          font-weight: 800;
          line-height: 1.3;
          margin-bottom: 1.25rem;
          color: #ffffff;
        }

        .highlight-text {
          color: #10b981;
        }

        .about-bio {
          font-size: 1.05rem;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 1rem;
        }

        .about-bio-secondary {
          font-size: 0.95rem;
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .career-focus-wrapper {
          background: rgba(17, 24, 39, 0.6);
          padding: 1.5rem;
          border-radius: 12px;
          border: 1px solid var(--border-color);
        }

        .focus-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .focus-icon {
          color: #10b981;
        }

        .focus-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
        }

        .focus-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.875rem;
          color: var(--text-main);
        }

        .check-icon {
          color: #10b981;
          flex-shrink: 0;
        }

        /* GitHub Activity Widget Container */
        .github-stats-container {
          padding: 1.75rem;
          background: rgba(11, 15, 23, 0.85);
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .github-stats-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .stats-title-group {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .stats-title-group h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: #ffffff;
        }

        .github-profile-link {
          font-size: 0.85rem;
          color: #10b981;
          text-decoration: none;
          font-family: var(--font-mono);
          transition: color 0.2s;
        }

        .github-profile-link:hover {
          color: #34d399;
          text-decoration: underline;
        }

        .stats-widgets-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          align-items: center;
        }

        .github-stat-img {
          width: 100%;
          height: auto;
          border-radius: 10px;
          border: 1px solid var(--border-color);
        }

        .text-emerald { color: #10b981; }

        @media (max-width: 850px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
          .focus-grid {
            grid-template-columns: 1fr;
          }
          .stats-widgets-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
