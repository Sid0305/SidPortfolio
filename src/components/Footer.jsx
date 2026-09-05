import React from 'react';
import { ArrowUp, Mail, Code2, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalDetails } from '../data/portfolioData';

const Footer = ({ onOpenTerminal }) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="logo-box">SB</span>
              <span className="logo-name">Siddharth <span className="highlight">Bharti</span></span>
            </a>
            <p className="footer-tagline">
              Java Backend Developer focused on Microservices, Spring Boot & Distributed Scalable Systems.
            </p>
          </div>

          <div className="footer-nav">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#architecture">Architecture</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-socials-col">
            <h4 className="footer-title">Connect & Dev Tools</h4>
            <div className="footer-socials-row">
              <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" className="footer-social-btn" title="GitHub">
                <GithubIcon size={18} />
              </a>
              <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-btn" title="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
              <a href={`mailto:${personalDetails.email}`} className="footer-social-btn" title="Email">
                <Mail size={18} />
              </a>
              <button onClick={onOpenTerminal} className="footer-social-btn terminal-shortcut" title="Open Terminal CLI">
                <Terminal size={18} />
              </button>
            </div>
            <div className="vercel-badge">
              <span className="vercel-triangle">▲</span> Ready for Vercel Deployment
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text">
            © {new Date().getFullYear()} Siddharth Bharti. Built with <Code2 size={14} className="inline-icon" /> React JS & Vite.
          </p>

          <button className="back-to-top-btn" onClick={scrollToTop} aria-label="Back to top">
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>

      <style>{`
        .footer {
          background: #04070d;
          border-top: 1px solid var(--border-color);
          padding-top: 4rem;
          padding-bottom: 2rem;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
          padding-bottom: 2.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          margin-bottom: 1rem;
        }

        .footer-tagline {
          font-size: 0.9rem;
          color: var(--text-muted);
          max-width: 320px;
          line-height: 1.6;
        }

        .footer-title {
          font-size: 1rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1.25rem;
        }

        .footer-links {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.6rem;
        }

        .footer-links a {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.875rem;
          transition: color 0.2s ease;
        }

        .footer-links a:hover {
          color: #10b981;
        }

        .footer-socials-row {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .footer-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
          text-decoration: none;
          cursor: pointer;
        }

        .footer-social-btn:hover {
          color: #10b981;
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.12);
        }

        .terminal-shortcut:hover {
          color: #a78bfa;
          border-color: #a78bfa;
          background: rgba(139, 92, 246, 0.15);
        }

        .vercel-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: #ffffff;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          padding: 0.3rem 0.75rem;
          border-radius: 6px;
        }

        .vercel-triangle {
          font-size: 0.7rem;
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .copyright-text {
          font-size: 0.85rem;
          color: var(--text-dim);
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .inline-icon {
          color: #10b981;
        }

        .back-to-top-btn {
          background: transparent;
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          padding: 0.4rem 0.85rem;
          border-radius: 6px;
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          cursor: pointer;
          transition: var(--transition);
        }

        .back-to-top-btn:hover {
          color: #ffffff;
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.1);
        }

        @media (max-width: 768px) {
          .footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
