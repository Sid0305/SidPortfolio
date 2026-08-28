import React from 'react';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="section-padding education-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">
            <GraduationCap size={14} />
            Academic Qualification
          </span>
          <h2 className="section-title">
            Education & <span className="text-gradient">Credentials</span>
          </h2>
        </div>

        {/* Education Grid Cards */}
        <div className="education-grid">
          {educationData.map((edu, idx) => (
            <div className="education-card glass-card" key={idx}>
              <div className="edu-badge-row">
                <span className="edu-year">
                  <Calendar size={13} />
                  {edu.year}
                </span>
                <span className={`edu-score-badge ${parseFloat(edu.score) >= 80 ? 'high-score' : ''}`}>
                  <Award size={13} />
                  {edu.score} Marks/CGPA
                </span>
              </div>

              <h3 className="edu-degree">{edu.degree}</h3>
              <p className="edu-institution">{edu.institution}</p>

              <div className="edu-footer">
                <span className="edu-status-tag">{edu.status}</span>
                <p className="edu-highlight">{edu.highlight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .education-section {
          position: relative;
        }

        .education-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 1.5rem;
        }

        .education-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid var(--border-color);
        }

        .edu-badge-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .edu-year {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.8rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.04);
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          border: 1px solid var(--border-color);
        }

        .edu-score-badge {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.8rem;
          font-family: var(--font-mono);
          font-weight: 600;
          color: #10b981;
          background: rgba(16, 185, 129, 0.1);
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          border: 1px solid rgba(16, 185, 129, 0.25);
        }

        .high-score {
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.2);
        }

        .edu-degree {
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.35rem;
          line-height: 1.3;
        }

        .edu-institution {
          font-size: 0.875rem;
          color: #9ca3af;
          margin-bottom: 1.5rem;
        }

        .edu-footer {
          border-top: 1px dashed var(--border-color);
          padding-top: 1rem;
        }

        .edu-status-tag {
          font-size: 0.7rem;
          font-weight: 600;
          color: #3b82f6;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: block;
          margin-bottom: 0.35rem;
        }

        .edu-highlight {
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.5;
        }
      `}</style>
    </section>
  );
};

export default Education;
