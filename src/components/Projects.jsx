import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Info, ArrowUpRight, Cpu } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-padding projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">
            <FolderGit2 size={14} />
            Portfolio Showcase
          </span>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projectsData.map((project) => (
            <div className="project-card glass-card" key={project.id}>
              {/* Card Header */}
              <div className="project-card-header">
                <div className="project-top-row">
                  <div className="folder-icon-box">
                    <FolderGit2 size={24} className="folder-icon" />
                  </div>

                  <div className="project-actions">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link"
                        title="GitHub Repository"
                      >
                        <GithubIcon size={18} />
                      </a>
                    )}
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link"
                        title="Live Preview"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="project-tag-bar">
                  <span
                    className="project-tag"
                    style={{
                      backgroundColor: `${project.badgeColor}15`,
                      color: project.badgeColor,
                      borderColor: `${project.badgeColor}35`,
                    }}
                  >
                    {project.tag}
                  </span>
                  <span className="project-architecture-label">{project.subtitle}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
              </div>

              {/* Card Body */}
              <div className="project-card-body">
                <p className="project-short-desc">{project.shortDesc}</p>

                {/* Tech Badges */}
                <div className="project-tech-badges">
                  {project.techStack.slice(0, 5).map((tech, idx) => (
                    <span className="tech-badge" key={idx}>
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="tech-badge more-badge">+{project.techStack.length - 5}</span>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="project-card-footer">
                <button
                  className="btn btn-outline btn-sm w-full details-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  <Info size={16} />
                  <span>View Details & Architecture</span>
                  <ArrowUpRight size={14} className="btn-arrow" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Details Modal Popup */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <style>{`
        .projects-section {
          position: relative;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 2rem;
        }

        .project-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: rgba(17, 24, 39, 0.75);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border-color);
        }

        .project-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .folder-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .folder-icon {
          color: #10b981;
        }

        .project-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .project-action-link {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
          text-decoration: none;
        }

        .project-action-link:hover {
          color: #ffffff;
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.15);
        }

        .project-tag-bar {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .project-tag {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.2rem 0.6rem;
          border-radius: 9999px;
          border: 1px solid;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .project-architecture-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }

        .project-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.85rem;
          line-height: 1.3;
        }

        .project-short-desc {
          font-size: 0.9rem;
          color: #9ca3af;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .project-tech-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1.5rem;
        }

        .tech-badge {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          color: #d1d5db;
          font-size: 0.75rem;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
          font-family: var(--font-mono);
        }

        .more-badge {
          color: #10b981;
          border-color: rgba(16, 185, 129, 0.3);
          background: rgba(16, 185, 129, 0.08);
        }

        .details-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
        }

        .details-btn:hover .btn-arrow {
          transform: translate(2px, -2px);
        }

        .btn-arrow {
          transition: transform 0.2s ease;
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
