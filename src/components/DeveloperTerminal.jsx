import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, Minimize2, Maximize2, Play, Copy, Check } from 'lucide-react';
import { personalDetails, skillsData, projectsData, experienceData } from '../data/portfolioData';

const DeveloperTerminal = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    {
      type: 'system',
      content: `Welcome to Siddharth Bharti's Developer CLI v2.0
Type 'help' or click the quick command chips below to inspect backend details.`
    }
  ]);
  const [copied, setCopied] = useState(false);
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory = [...history, { type: 'user', content: `$ ${cmd}` }];

    switch (trimmed) {
      case 'help':
        newHistory.push({
          type: 'response',
          content: `Available Commands:
  • help          - List all terminal commands
  • about         - Detailed bio & education
  • skills        - View full technical stack breakdown
  • projects      - List microservices & web apps
  • experience    - Professional backend work history
  • architecture  - Microservices & observability paradigm
  • contact       - Get direct contact details & social links
  • sudo hire     - Special recruiter command ✨
  • clear         - Clear terminal screen`
        });
        break;

      case 'about':
        newHistory.push({
          type: 'response',
          content: `[PROFILE] ${personalDetails.name}
Role: ${personalDetails.role}
Location: ${personalDetails.location}
Status: Final Year MCA @ AKTU (83%) | BCA @ CCSU (77%)
Summary: ${personalDetails.aboutSummary}`
        });
        break;

      case 'skills':
        const formattedSkills = skillsData
          .map(cat => `[${cat.category.toUpperCase()}]\n` + cat.skills.map(s => `  • ${s.name.padEnd(20, ' ')} [${s.level}%] - ${s.desc}`).join('\n'))
          .join('\n\n');
        newHistory.push({ type: 'response', content: formattedSkills });
        break;

      case 'projects':
        const formattedProjects = projectsData
          .map(p => `🚀 ${p.title} (${p.subtitle})
  Tag: ${p.tag}
  Tech: ${p.techStack.join(', ')}
  Description: ${p.shortDesc}`)
          .join('\n\n');
        newHistory.push({ type: 'response', content: formattedProjects });
        break;

      case 'experience':
        const formattedExp = experienceData
          .map(e => `💼 ${e.role} @ ${e.company} (${e.period})
  Location: ${e.location} | Type: ${e.type}
  Key Achievements:
` + e.highlights.map(h => `   - ${h}`).join('\n'))
          .join('\n\n');
        newHistory.push({ type: 'response', content: formattedExp });
        break;

      case 'architecture':
        newHistory.push({
          type: 'response',
          content: `⚡ BACKEND DESIGN PHILOSOPHY
"Understand the problem → Design the solution → Write clean, scalable code."

System Flow Pattern:
  [Client App] ──> [Spring Cloud Gateway]
                         │
        ┌────────────────┼────────────────┐
        ▼                ▼                ▼
  [Patient MS]     [Shoppers MS]    [Auth Service]
        │                │                │
   (MySQL DB)      (Kafka Stream)    (PostgreSQL)
                         │
                  ┌──────┴──────┐
                  ▼             ▼
             [ELK Stack]   [Zipkin Tracing]`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'response',
          content: `📧 Email:    ${personalDetails.email}
📞 Phone:    ${personalDetails.phone}
📍 Location: ${personalDetails.location}
🐙 GitHub:   ${personalDetails.github}
💼 LinkedIn: ${personalDetails.linkedin}`
        });
        break;

      case 'sudo hire':
        newHistory.push({
          type: 'success',
          content: `🎉 ACCESS GRANTED! 
Siddharth Bharti is ready for immediate Java Backend / Microservices engineering roles.
Direct Contact: ${personalDetails.email} | Phone: ${personalDetails.phone}
Status: Highly Motivated & Available for Interview!`
        });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'error',
          content: `zsh: command not found: ${trimmed}. Type 'help' for available commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleCommand(inputVal);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalDetails.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="terminal-overlay" onClick={onClose}>
      <div className="terminal-window" onClick={(e) => e.stopPropagation()}>
        {/* Terminal Header */}
        <div className="terminal-header">
          <div className="terminal-controls">
            <button className="control-btn close" onClick={onClose} title="Close">
              <X size={12} />
            </button>
            <button className="control-btn minimize" title="Minimize">
              <Minimize2 size={12} />
            </button>
            <button className="control-btn maximize" title="Maximize">
              <Maximize2 size={12} />
            </button>
          </div>
          <div className="terminal-title">
            <Terminal size={14} className="terminal-icon" />
            <span>siddharth@java-backend:~ (zsh)</span>
          </div>
          <div className="terminal-actions">
            <button className="copy-btn" onClick={copyEmail} title="Copy Email">
              {copied ? <Check size={14} className="text-emerald" /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'Email'}</span>
            </button>
          </div>
        </div>

        {/* Quick Command Chips */}
        <div className="terminal-chips">
          <span className="chips-label">Quick Run:</span>
          {['help', 'about', 'skills', 'projects', 'architecture', 'contact', 'sudo hire'].map((cmd) => (
            <button key={cmd} className="chip-btn" onClick={() => handleCommand(cmd)}>
              <Play size={10} className="play-icon" />
              <span>{cmd}</span>
            </button>
          ))}
        </div>

        {/* Terminal Body */}
        <div className="terminal-body">
          {history.map((item, idx) => (
            <div key={idx} className={`terminal-line ${item.type}`}>
              <pre>{item.content}</pre>
            </div>
          ))}
          
          <form onSubmit={handleFormSubmit} className="terminal-prompt-form">
            <span className="prompt-symbol">sb@java-backend:~$</span>
            <input
              ref={inputRef}
              type="text"
              className="prompt-input"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="type a command (e.g. 'skills' or 'sudo hire')..."
              autoFocus
            />
          </form>
          <div ref={terminalEndRef} />
        </div>
      </div>

      <style>{`
        .terminal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(4, 7, 13, 0.85);
          backdrop-filter: blur(12px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: fadeIn 0.25s ease-out;
        }

        .terminal-window {
          width: 100%;
          max-width: 850px;
          height: 520px;
          background: #0b0f17;
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 30px rgba(16, 185, 129, 0.15);
          overflow: hidden;
          font-family: 'JetBrains Mono', monospace;
        }

        .terminal-header {
          background: #111827;
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .terminal-controls {
          display: flex;
          gap: 0.5rem;
        }

        .control-btn {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: rgba(0,0,0,0.6);
        }

        .control-btn.close { background: #ef4444; }
        .control-btn.minimize { background: #f59e0b; }
        .control-btn.maximize { background: #10b981; }

        .terminal-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: #9ca3af;
        }

        .terminal-icon {
          color: #10b981;
        }

        .copy-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #d1d5db;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .copy-btn:hover {
          border-color: #10b981;
          color: #10b981;
        }

        .terminal-chips {
          background: #0e1420;
          padding: 0.5rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          overflow-x: auto;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .chips-label {
          font-size: 0.75rem;
          color: #6b7280;
          white-space: nowrap;
        }

        .chip-btn {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.25);
          color: #34d399;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          white-space: nowrap;
          transition: all 0.2s;
        }

        .chip-btn:hover {
          background: rgba(16, 185, 129, 0.25);
          transform: translateY(-1px);
        }

        .play-icon {
          color: #10b981;
        }

        .terminal-body {
          flex: 1;
          padding: 1.25rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          background: #090d14;
        }

        .terminal-line pre {
          margin: 0;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.85rem;
          white-space: pre-wrap;
          word-break: break-word;
          line-height: 1.5;
        }

        .terminal-line.user { color: #38bdf8; font-weight: 600; }
        .terminal-line.system { color: #9ca3af; }
        .terminal-line.response { color: #e2e8f0; }
        .terminal-line.success { color: #34d399; background: rgba(16, 185, 129, 0.1); padding: 0.75rem; border-radius: 6px; border: 1px solid rgba(16, 185, 129, 0.3); }
        .terminal-line.error { color: #f87171; }

        .terminal-prompt-form {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.25rem;
        }

        .prompt-symbol {
          color: #10b981;
          font-weight: 700;
          font-size: 0.875rem;
          white-space: nowrap;
        }

        .prompt-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #ffffff;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.875rem;
        }

        .text-emerald { color: #10b981; }

        @media (max-width: 600px) {
          .terminal-window {
            height: 90vh;
          }
        }
      `}</style>
    </div>
  );
};

export default DeveloperTerminal;
