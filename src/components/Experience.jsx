import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="section-padding experience-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">
            <Briefcase size={14} />
            Career History
          </span>
          <h2 className="section-title">
            Professional <span className="text-gradient">Experience</span>
          </h2>
        </div>

        <div className="timeline-container">
          {experienceData.map((exp, idx) => (
            <div className="timeline-item" key={idx}>
              {/* Timeline Marker Icon */}
              <div className="timeline-marker">
                <div className="marker-dot">
                  <Briefcase size={16} />
                </div>
              </div>

              {/* Experience Card Content */}
              <div className="timeline-content glass-card">
                <div className="exp-header">
                  <div>
                    <span className="exp-type-badge">{exp.type}</span>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company-row">
                      <Building2 size={16} className="company-icon" />
                      <span className="exp-company">{exp.company}</span>
                      <span className="dot-divider">•</span>
                      <MapPin size={14} className="location-icon" />
                      <span className="exp-location">{exp.location}</span>
                    </div>
                  </div>

                  <div className="exp-period-badge">
                    <Calendar size={14} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="exp-body">
                  <ul className="exp-bullets">
                    {exp.highlights.map((bullet, bulletIdx) => (
                      <li key={bulletIdx}>
                        <CheckCircle2 size={16} className="bullet-icon" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .experience-section {
          position: relative;
        }

        .timeline-container {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          padding-left: 2rem;
        }

        .timeline-container::before {
          content: '';
          position: absolute;
          left: 17px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, #10b981 0%, rgba(16, 185, 129, 0.1) 100%);
        }

        .timeline-item {
          position: relative;
          margin-bottom: 2.5rem;
        }

        .timeline-marker {
          position: absolute;
          left: -2rem;
          top: 0;
        }

        .marker-dot {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #111827;
          border: 2px solid #10b981;
          color: #10b981;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px rgba(16, 185, 129, 0.4);
        }

        .timeline-content {
          padding: 2rem;
          margin-left: 1rem;
          background: rgba(17, 24, 39, 0.75);
          backdrop-filter: blur(10px);
        }

        .exp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .exp-type-badge {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          color: #10b981;
          background: rgba(16, 185, 129, 0.1);
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          border: 1px solid rgba(16, 185, 129, 0.25);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
        }

        .exp-role {
          font-size: 1.4rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 0.35rem;
        }

        .exp-company-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .company-icon, .location-icon {
          color: #10b981;
        }

        .dot-divider {
          color: var(--text-dim);
        }

        .exp-period-badge {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          padding: 0.4rem 0.85rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-family: var(--font-mono);
          color: #10b981;
          white-space: nowrap;
        }

        .exp-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .exp-bullets li {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.95rem;
          color: #d1d5db;
          line-height: 1.6;
        }

        .bullet-icon {
          color: #10b981;
          margin-top: 0.25rem;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .exp-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .timeline-container {
            padding-left: 1.5rem;
          }
          .timeline-marker {
            left: -1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
