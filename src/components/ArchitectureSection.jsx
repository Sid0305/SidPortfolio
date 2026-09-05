import React, { useState } from 'react';
import { Cpu, Server, Database, Radio, Activity, Layers, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const ArchitectureSection = () => {
  const [activeNode, setActiveNode] = useState('gateway');

  const nodesInfo = {
    gateway: {
      title: "Spring Cloud API Gateway",
      badge: "Edge Service",
      icon: <Server className="text-emerald" size={24} />,
      desc: "Central entry point handling routing, security, rate limiting, and CORS verification before requests touch internal microservices.",
      tech: ["Spring Cloud Gateway", "JWT Auth", "Eureka Discovery"]
    },
    services: {
      title: "Microservices Business Layer",
      badge: "Core Domain",
      icon: <Cpu className="text-blue" size={24} />,
      desc: "Independent Spring Boot services (Patient, Shoppers, Product, Order) implementing strict DTO validation, JPA transaction management, and REST APIs.",
      tech: ["Java 17/21", "Spring Boot 3.x", "Spring Data JPA"]
    },
    kafka: {
      title: "Apache Kafka Event Stream",
      badge: "Async Messaging",
      icon: <Radio className="text-pink" size={24} />,
      desc: "Decoupled asynchronous event propagation for high-concurrency order placement, notification processing, and audit logs without blocking HTTP request threads.",
      tech: ["Apache Kafka", "Kafka Producers/Consumers", "Event Driven"]
    },
    database: {
      title: "Isolated Relational & NoSQL Storage",
      badge: "Persistence Layer",
      icon: <Database className="text-amber" size={24} />,
      desc: "Domain-isolated MySQL & PostgreSQL schemas per service to maintain microservice autonomy and prevent cross-database coupling.",
      tech: ["MySQL", "PostgreSQL", "Hibernate ORM", "MongoDB"]
    },
    observability: {
      title: "Distributed Observability & Telemetry",
      badge: "Production Monitoring",
      icon: <Activity className="text-purple" size={24} />,
      desc: "Complete distributed tracing with Zipkin, aggregated logs in Elasticsearch/Kibana (ELK), and custom Grafana metrics dashboards driven by Prometheus.",
      tech: ["ELK Stack", "Zipkin Tracing", "Prometheus & Grafana", "Docker/K8s"]
    }
  };

  return (
    <section id="architecture" className="section-padding architecture-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">
            <Layers size={14} />
            System Design & Methodology
          </span>
          <h2 className="section-title">
            Engineering <span className="text-gradient">Philosophy</span>
          </h2>
          <p className="section-desc">
            "Understand the problem → Design the solution → Write clean, scalable code."
          </p>
        </div>

        {/* 3 Steps Methodology Cards */}
        <div className="pillars-grid">
          <div className="pillar-card glass-card">
            <div className="pillar-number">01</div>
            <div className="pillar-icon-box step-1">
              <ShieldCheck size={24} />
            </div>
            <h3>1. Domain & API Design</h3>
            <p>Define clear boundary contexts, DTO models, and RESTful contracts with robust input validation and transaction isolation.</p>
          </div>

          <div className="pillar-card glass-card">
            <div className="pillar-number">02</div>
            <div className="pillar-icon-box step-2">
              <Zap size={24} />
            </div>
            <h3>2. Event-Driven Microservices</h3>
            <p>Build scalable Spring Boot services communicating asynchronously via Apache Kafka streams to deliver high availability and resilience.</p>
          </div>

          <div className="pillar-card glass-card">
            <div className="pillar-number">03</div>
            <div className="pillar-icon-box step-3">
              <Activity size={24} />
            </div>
            <h3>3. End-to-End Observability</h3>
            <p>Monitor request lifecycles across distributed nodes with Zipkin latency tracing, ELK log aggregation, and Grafana cluster dashboards.</p>
          </div>
        </div>

        {/* Interactive Microservices Visual Matrix */}
        <div className="arch-interactive-card glass-card">
          <div className="arch-card-header">
            <h3>Interactive Microservices Architecture Pipeline</h3>
            <span className="arch-hint">Click any node below to inspect tech details</span>
          </div>

          <div className="arch-diagram-flow">
            {Object.keys(nodesInfo).map((key, index) => {
              const node = nodesInfo[key];
              const isSelected = activeNode === key;
              return (
                <React.Fragment key={key}>
                  <div
                    className={`flow-node ${isSelected ? 'selected' : ''}`}
                    onClick={() => setActiveNode(key)}
                  >
                    <div className="node-icon-wrapper">
                      {node.icon}
                    </div>
                    <span className="node-title">{node.title.split(' ')[0]}</span>
                    <span className="node-badge">{node.badge}</span>
                  </div>
                  {index < Object.keys(nodesInfo).length - 1 && (
                    <div className="flow-arrow">
                      <ArrowRight size={18} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Detailed Node Inspector Box */}
          <div className="arch-inspector">
            <div className="inspector-header">
              <div className="inspector-title-row">
                {nodesInfo[activeNode].icon}
                <h4>{nodesInfo[activeNode].title}</h4>
              </div>
              <span className="inspector-tag">{nodesInfo[activeNode].badge}</span>
            </div>
            <p className="inspector-desc">{nodesInfo[activeNode].desc}</p>
            <div className="inspector-tech-pills">
              <span className="tech-label">Stack Used:</span>
              {nodesInfo[activeNode].tech.map((t, idx) => (
                <span key={idx} className="tech-pill">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .architecture-section {
          position: relative;
        }

        .section-desc {
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.95rem;
          margin-top: 0.5rem;
          font-style: italic;
        }

        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 3.5rem;
        }

        .pillar-card {
          padding: 2rem 1.5rem;
          position: relative;
          overflow: hidden;
          background: rgba(17, 24, 39, 0.7);
        }

        .pillar-number {
          position: absolute;
          top: 1rem;
          right: 1.25rem;
          font-size: 2.5rem;
          font-weight: 900;
          font-family: var(--font-mono);
          color: rgba(255, 255, 255, 0.04);
        }

        .pillar-icon-box {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }

        .step-1 { background: rgba(16, 185, 129, 0.15); color: #10b981; }
        .step-2 { background: rgba(59, 130, 246, 0.15); color: #3b82f6; }
        .step-3 { background: rgba(139, 92, 246, 0.15); color: #8b5cf6; }

        .pillar-card h3 {
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.6rem;
        }

        .pillar-card p {
          font-size: 0.9rem;
          color: #9ca3af;
          line-height: 1.6;
        }

        /* Interactive Architecture Visual */
        .arch-interactive-card {
          padding: 2.25rem;
          background: rgba(11, 15, 23, 0.85);
          border: 1px solid rgba(16, 185, 129, 0.25);
        }

        .arch-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .arch-card-header h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
        }

        .arch-hint {
          font-size: 0.8rem;
          color: #10b981;
          font-family: var(--font-mono);
          background: rgba(16, 185, 129, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .arch-diagram-flow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          margin-bottom: 2rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
        }

        .flow-node {
          flex: 1;
          min-width: 130px;
          padding: 1.25rem 0.75rem;
          background: rgba(17, 24, 39, 0.6);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: center;
        }

        .flow-node:hover, .flow-node.selected {
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.1);
          transform: translateY(-4px);
          box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.25);
        }

        .node-icon-wrapper {
          margin-bottom: 0.5rem;
        }

        .node-title {
          font-size: 0.85rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.25rem;
        }

        .node-badge {
          font-size: 0.65rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }

        .flow-arrow {
          color: var(--text-dim);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* Inspector Box */
        .arch-inspector {
          background: rgba(17, 24, 39, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 1.5rem;
          animation: fadeIn 0.3s ease-out;
        }

        .inspector-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.75rem;
        }

        .inspector-title-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .inspector-title-row h4 {
          font-size: 1.1rem;
          font-weight: 700;
          color: #ffffff;
        }

        .inspector-tag {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: #10b981;
          background: rgba(16, 185, 129, 0.15);
          padding: 0.2rem 0.65rem;
          border-radius: 4px;
        }

        .inspector-desc {
          font-size: 0.925rem;
          color: #d1d5db;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .inspector-tech-pills {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .tech-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }

        .tech-pill {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.65rem;
          border-radius: 6px;
          font-size: 0.78rem;
          color: #ffffff;
          font-family: var(--font-mono);
        }

        .text-emerald { color: #10b981; }
        .text-blue { color: #3b82f6; }
        .text-pink { color: #ec4899; }
        .text-amber { color: #f59e0b; }
        .text-purple { color: #8b5cf6; }

        @media (max-width: 850px) {
          .pillars-grid {
            grid-template-columns: 1fr;
          }
          .arch-diagram-flow {
            flex-direction: column;
            gap: 1rem;
          }
          .flow-arrow {
            transform: rotate(90deg);
          }
        }
      `}</style>
    </section>
  );
};

export default ArchitectureSection;
