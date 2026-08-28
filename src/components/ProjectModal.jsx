import React from 'react';
import { X, ExternalLink, Cpu, CheckCircle2, ShieldAlert, BookOpen, Layers, Server, Database, Activity } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="project-modal-card glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div>
            <div className="modal-badge-wrapper">
              <span className="modal-tag" style={{ backgroundColor: `${project.badgeColor}20`, color: project.badgeColor, borderColor: `${project.badgeColor}40` }}>
                {project.tag}
              </span>
              <span className="modal-subtitle-text">{project.subtitle}</span>
            </div>
            <h2 className="modal-title">{project.title}</h2>
          </div>

          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body Scrollable */}
        <div className="modal-body">
          {/* Tech Stack Badges */}
          <div className="modal-section">
            <h4 className="section-small-title"><Cpu size={16} /> Tech Stack & Tools</h4>
            <div className="tech-badge-container">
              {project.techStack.map((tech, i) => (
                <span key={i} className="modal-tech-badge">{tech}</span>
              ))}
            </div>
          </div>

          {/* Overview */}
          <div className="modal-section">
            <h4 className="section-small-title"><BookOpen size={16} /> Overview & Business Value</h4>
            <p className="modal-description">{project.fullDesc}</p>
          </div>

          {/* Architecture Visual Diagram Card */}
          <div className="modal-section">
            <h4 className="section-small-title"><Layers size={16} /> System Architecture</h4>
            
            <div className="architecture-box">
              <div className="arch-header">
                <span className="arch-type">Type: {project.architecture.type}</span>
                {project.architecture.gateway && <span className="arch-gateway">Gateway: {project.architecture.gateway}</span>}
              </div>

              {/* Graphical Architecture Flow Diagram */}
              <div className="arch-diagram">
                <div className="diagram-row gateway-row">
                  <div className="diagram-node node-gateway">
                    <Server size={16} />
                    <span>API Gateway / Eureka</span>
                  </div>
                </div>

                <div className="diagram-arrow">↓</div>

                <div className="diagram-row services-row">
                  {project.architecture.services.map((srv, idx) => (
                    <div className="diagram-node node-service" key={idx}>
                      <Cpu size={14} />
                      <span>{srv}</span>
                    </div>
                  ))}
                </div>

                {project.architecture.messaging && (
                  <>
                    <div className="diagram-arrow">↕ Event Bus</div>
                    <div className="diagram-row kafka-row">
                      <div className="diagram-node node-kafka">
                        <Activity size={16} />
                        <span>{project.architecture.messaging}</span>
                      </div>
                    </div>
                  </>
                )}

                <div className="diagram-arrow">↓</div>

                <div className="diagram-row db-row">
                  <div className="diagram-node node-db">
                    <Database size={16} />
                    <span>{project.architecture.database || "Database Tier"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="modal-section">
            <h4 className="section-small-title"><CheckCircle2 size={16} /> Key Features & Implementation</h4>
            <ul className="modal-features-list">
              {project.features.map((feat, i) => (
                <li key={i}>
                  <CheckCircle2 size={16} className="feature-check" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="modal-footer">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <GithubIcon size={18} />
              <span>View Source Code on GitHub</span>
            </a>
          )}
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <ExternalLink size={18} />
              <span>Live Demo</span>
            </a>
          )}
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>

      <style>{`
        .project-modal-card {
          width: 100%;
          max-width: 780px;
          max-height: 88vh;
          display: flex;
          flex-direction: column;
          background: #0f172a;
          border: 1px solid rgba(16, 185, 129, 0.3);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 30px rgba(16, 185, 129, 0.2);
          overflow: hidden;
          position: relative;
        }

        .modal-header {
          padding: 1.5rem 1.75rem;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          background: rgba(15, 23, 42, 0.95);
        }

        .modal-badge-wrapper {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .modal-tag {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          border: 1px solid;
          text-transform: uppercase;
        }

        .modal-subtitle-text {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }

        .modal-title {
          font-size: 1.6rem;
          font-weight: 800;
          color: #ffffff;
        }

        .modal-close-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
        }

        .modal-close-btn:hover {
          color: #ffffff;
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.4);
        }

        .modal-body {
          padding: 1.75rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .section-small-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: #10b981;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .tech-badge-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .modal-tech-badge {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          color: #e5e7eb;
          font-size: 0.8rem;
          padding: 0.3rem 0.75rem;
          border-radius: 6px;
          font-family: var(--font-mono);
        }

        .modal-description {
          font-size: 0.95rem;
          color: #9ca3af;
          line-height: 1.6;
        }

        /* Architecture Visual Box */
        .architecture-box {
          background: rgba(11, 15, 23, 0.8);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 1.25rem;
        }

        .arch-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px dashed var(--border-color);
        }

        .arch-diagram {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
        }

        .diagram-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          justify-content: center;
          width: 100%;
        }

        .diagram-node {
          background: rgba(17, 24, 39, 0.9);
          border: 1px solid var(--border-color);
          padding: 0.4rem 0.85rem;
          border-radius: 6px;
          font-size: 0.8rem;
          font-weight: 600;
          color: #ffffff;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .node-gateway { border-color: rgba(59, 130, 246, 0.5); color: #60a5fa; }
        .node-service { border-color: rgba(16, 185, 129, 0.5); color: #34d399; }
        .node-kafka { border-color: rgba(236, 72, 153, 0.5); color: #f472b6; }
        .node-db { border-color: rgba(245, 158, 11, 0.5); color: #fbbf24; }

        .diagram-arrow {
          font-size: 0.8rem;
          color: var(--text-dim);
          font-family: var(--font-mono);
        }

        .modal-features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .modal-features-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.9rem;
          color: #d1d5db;
          line-height: 1.5;
        }

        .feature-check {
          color: #10b981;
          margin-top: 0.15rem;
          flex-shrink: 0;
        }

        .modal-footer {
          padding: 1.25rem 1.75rem;
          border-top: 1px solid var(--border-color);
          background: rgba(15, 23, 42, 0.95);
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 1rem;
        }

        @media (max-width: 600px) {
          .modal-footer {
            flex-direction: column;
          }
          .modal-footer .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default ProjectModal;
