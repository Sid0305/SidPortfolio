import React, { useState } from 'react';
import { 
  Code, 
  Server, 
  Database, 
  Radio, 
  Layers, 
  Wrench, 
  Cpu, 
  Check 
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Programming': return <Code size={20} />;
    case 'Backend Development': return <Server size={20} />;
    case 'Databases': return <Database size={20} />;
    case 'Messaging & Async': return <Radio size={20} />;
    case 'DevOps & Observability': return <Layers size={20} />;
    case 'Tools & Ecosystem': return <Wrench size={20} />;
    default: return <Cpu size={20} />;
  }
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...skillsData.map(item => item.category)];

  const filteredCategories = activeCategory === 'All' 
    ? skillsData 
    : skillsData.filter(item => item.category === activeCategory);

  return (
    <section id="skills" className="section-padding skills-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">
            <Cpu size={14} />
            Tech Stack & Tools
          </span>
          <h2 className="section-title">
            Technical <span className="text-gradient">Skills</span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="filter-tabs">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredCategories.map((group, groupIdx) => (
            <div className="skill-category-card glass-card" key={groupIdx}>
              <div className="category-header">
                <div 
                  className="category-icon-box"
                  style={{ color: group.color, backgroundColor: `${group.color}15`, borderColor: `${group.color}30` }}
                >
                  {getCategoryIcon(group.category)}
                </div>
                <h3 className="category-title">{group.category}</h3>
              </div>

              <div className="skill-items-list">
                {group.skills.map((skill, skillIdx) => (
                  <div className="skill-item" key={skillIdx}>
                    <div className="skill-info">
                      <div className="skill-name-row">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-badge">{skill.level}%</span>
                      </div>
                      <p className="skill-desc">{skill.desc}</p>
                    </div>
                    {/* Glowing Progress Bar */}
                    <div className="progress-track">
                      <div 
                        className="progress-fill" 
                        style={{ 
                          width: `${skill.level}%`, 
                          backgroundColor: group.color,
                          boxShadow: `0 0 10px ${group.color}60`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-section {
          background: linear-gradient(180deg, rgba(11,15,23,0) 0%, rgba(17,24,39,0.4) 50%, rgba(11,15,23,0) 100%);
        }

        .filter-tabs {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
        }

        .filter-btn {
          background: rgba(17, 24, 39, 0.7);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          padding: 0.5rem 1.15rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
        }

        .filter-btn:hover, .filter-btn.active {
          color: #ffffff;
          background: rgba(16, 185, 129, 0.15);
          border-color: #10b981;
          box-shadow: 0 0 15px rgba(16, 185, 129, 0.2);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 1.5rem;
        }

        .skill-category-card {
          padding: 1.75rem;
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(10px);
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .category-icon-box {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .category-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
        }

        .skill-items-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .skill-name-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.25rem;
        }

        .skill-name {
          font-weight: 600;
          font-size: 0.95rem;
          color: #f3f4f6;
        }

        .skill-badge {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
        }

        .skill-desc {
          font-size: 0.8rem;
          color: #9ca3af;
          margin-bottom: 0.5rem;
        }

        .progress-track {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          border-radius: 3px;
          transition: width 1s ease-in-out;
        }

        @media (max-width: 600px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
