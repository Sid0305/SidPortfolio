import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Terminal, Code2 } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

const Navbar = ({ onOpenResume, onOpenTerminal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['home', 'about', 'architecture', 'skills', 'projects', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Architecture', href: '#architecture', id: 'architecture' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand Logo */}
        <a href="#home" className="nav-logo">
          <span className="logo-box">SB</span>
          <div className="logo-text">
            <span className="logo-name">Siddharth <span className="highlight">Bharti</span></span>
            <span className="logo-role">Java Backend Dev</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button 
              className="btn btn-terminal btn-sm"
              onClick={onOpenTerminal}
              title="Open Interactive Developer Terminal"
            >
              <Terminal size={15} />
              <span>CLI</span>
            </button>

            <button 
              className="btn btn-primary btn-sm nav-resume-btn"
              onClick={onOpenResume}
            >
              <FileText size={15} />
              <span>Resume</span>
            </button>
          </div>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="mobile-drawer-btn">
              <button 
                className="btn btn-terminal w-full mb-2"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
              >
                <Terminal size={18} />
                <span>Launch CLI Console</span>
              </button>
              <button 
                className="btn btn-primary w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
              >
                <FileText size={18} />
                <span>Download Resume</span>
              </button>
            </li>
          </ul>
        </div>
      )}

      <style>{`
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 999;
          padding: 1.25rem 0;
          transition: all 0.3s ease;
          background: transparent;
        }

        .navbar-header.scrolled {
          padding: 0.75rem 0;
          background: rgba(7, 10, 17, 0.9);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.8);
        }

        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }

        .logo-box {
          width: 42px;
          height: 42px;
          background: linear-gradient(135deg, #10b981, #059669);
          color: #04070d;
          font-weight: 900;
          font-size: 1.15rem;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.4);
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .logo-name {
          font-weight: 800;
          font-size: 1.1rem;
          color: #ffffff;
          line-height: 1.2;
        }

        .logo-name .highlight {
          color: #10b981;
        }

        .logo-role {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 1.75rem;
        }

        .nav-list {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          list-style: none;
        }

        .nav-link {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 500;
          transition: var(--transition);
          position: relative;
          padding: 0.25rem 0;
        }

        .nav-link:hover, .nav-link.active {
          color: #ffffff;
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #10b981;
          border-radius: 2px;
          box-shadow: 0 0 8px #10b981;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .btn-sm {
          padding: 0.45rem 0.9rem;
          font-size: 0.825rem;
        }

        .mobile-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-main);
          cursor: pointer;
        }

        .mobile-drawer {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: #070a11;
          border-bottom: 1px solid var(--border-color);
          padding: 1.5rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.9);
        }

        .mobile-nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .mobile-nav-link {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          display: block;
          padding: 0.4rem 0;
        }

        .mobile-nav-link.active {
          color: #10b981;
          font-weight: 600;
        }

        .mb-2 {
          margin-bottom: 0.5rem;
        }

        .w-full {
          width: 100%;
        }

        @media (max-width: 990px) {
          .desktop-nav {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
