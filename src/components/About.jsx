import React from 'react';
import { User, CheckCircle2, FileText, Target, MapPin, Mail, Phone } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

const About = ({ onOpenResume }) => {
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
              <p className="profile-role">Java Backend Developer</p>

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

              <div className="about-resume-cta">
                <button 
                  className="btn btn-primary w-full"
                  onClick={onOpenResume}
                >
                  <FileText size={18} />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Focus */}
          <div className="about-content">
            <h3 className="about-heading">
              Backend Developer specializing in <span className="highlight-text">Java & Microservices</span>
            </h3>

            <p className="about-bio">
              {personalDetails.aboutSummary}
            </p>

            <p className="about-bio-secondary">
              My background includes designing REST APIs, integrating ABHA healthcare workflows, building microservice communication pipelines using Apache Kafka, and setting up distributed observability with ELK Stack, Zipkin, Prometheus, and Grafana.
            </p>

            {/* Career Focus Highlights */}
            <div className="career-focus-wrapper">
              <h4 className="focus-title">
                <Target size={18} className="focus-icon" />
                Career Focus & Core Competencies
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
      </div>

      <style>{`
        .about-section {
          position: relative;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 2.5rem;
          align-items: center;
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
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(59, 130, 246, 0.2));
          border: 2px solid #10b981;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 25px rgba(16, 185, 129, 0.3);
        }

        .profile-avatar-large {
          font-size: 2.25rem;
          font-weight: 800;
          color: #10b981;
        }

        .profile-name {
          font-size: 1.35rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.25rem;
        }

        .profile-role {
          font-size: 0.875rem;
          color: #10b981;
          font-family: var(--font-mono);
          margin-bottom: 1.5rem;
        }

        .profile-details-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.75rem;
          text-align: left;
          background: rgba(11, 15, 23, 0.6);
          padding: 1rem;
          border-radius: 8px;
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

        .about-heading {
          font-size: 1.75rem;
          font-weight: 700;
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
          color: #9ca3af;
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .career-focus-wrapper {
          background: rgba(17, 24, 39, 0.6);
          padding: 1.5rem;
          border-radius: 10px;
          border: 1px solid var(--border-color);
        }

        .focus-title {
          font-size: 1.05rem;
          font-weight: 600;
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
          gap: 0.5rem;
          font-size: 0.875rem;
          color: var(--text-main);
        }

        .check-icon {
          color: #10b981;
          flex-shrink: 0;
        }

        @media (max-width: 850px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
          .focus-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
