import React from 'react';
import { X, Download, Printer, FileText, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';
import { personalDetails, skillsData, experienceData, educationData, projectsData } from '../data/portfolioData';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Generate raw text resume or open print window
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="resume-modal-card glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="resume-modal-header">
          <div className="resume-title-group">
            <FileText size={22} className="resume-icon" />
            <div>
              <h2 className="modal-title">Siddharth Bharti — Resume</h2>
              <p className="modal-subtitle">Java Backend Developer | Spring Boot | Microservices</p>
            </div>
          </div>

          <div className="header-actions">
            <button className="btn btn-primary btn-sm" onClick={handleDownload}>
              <Download size={16} />
              <span>Print / Save PDF</span>
            </button>
            <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume View */}
        <div className="resume-modal-body" id="printable-resume">
          {/* Header Contact Block */}
          <div className="resume-paper-header">
            <h1 className="resume-name">SIDDHARTH BHARTI</h1>
            <p className="resume-headline">JAVA BACKEND DEVELOPER | SPRING BOOT | MICROSERVICES</p>
            <div className="resume-contact-bar">
              <span><Mail size={13} /> siddharthbharti032587@gmail.com</span>
              <span><Phone size={13} /> +91-6202542188</span>
              <span><MapPin size={13} /> Ghaziabad, Uttar Pradesh, India</span>
            </div>
          </div>

          {/* Section: Professional Summary */}
          <div className="resume-section-block">
            <h3 className="resume-section-title">PROFESSIONAL SUMMARY</h3>
            <p className="resume-text">
              Java Backend Developer with 3+ months of professional experience working on real-world projects in a company environment. Hands-on experience with Java, Spring Boot, REST APIs, Microservices, JPA/Hibernate, and MySQL. Worked on a real-world Hospital Management System involving patient registration, appointments, OPD workflows, billing, prescriptions, and ABHA integration. Also experienced with event-driven services, Kafka, Docker, Kubernetes, centralized logging, distributed tracing, and application monitoring.
            </p>
          </div>

          {/* Section: Professional Experience */}
          <div className="resume-section-block">
            <h3 className="resume-section-title">PROFESSIONAL EXPERIENCE</h3>
            <div className="resume-exp-item">
              <div className="resume-exp-top">
                <strong>Java Backend Developer</strong>
                <span>3+ Months Professional Experience</span>
              </div>
              <ul className="resume-list">
                <li>Worked on real-world Java/Spring Boot projects in a professional company environment, contributing to backend development, bug fixing, API changes, database-related tasks, testing, and existing application workflows.</li>
                <li>Worked with an enterprise-style Hospital Management System built around Microservices, handling interconnected modules and business workflows while maintaining existing functionality.</li>
                <li>Worked with REST APIs, JPA/Hibernate, MySQL, validation, exception handling, and integration of patient-related services including ABHA verification and linking workflows.</li>
              </ul>
            </div>
          </div>

          {/* Section: Technical Skills */}
          <div className="resume-section-block">
            <h3 className="resume-section-title">TECHNICAL SKILLS</h3>
            <div className="resume-skills-grid">
              <div><strong>Programming:</strong> Java</div>
              <div><strong>Backend:</strong> Spring Boot, Microservices, REST APIs, Hibernate, JPA</div>
              <div><strong>Databases:</strong> MySQL, MongoDB | <strong>Messaging:</strong> Kafka</div>
              <div><strong>DevOps & Observability:</strong> Docker, Kubernetes, ELK Stack, Zipkin, Prometheus, Grafana</div>
              <div><strong>Tools:</strong> Git, IntelliJ IDEA, Eclipse, Postman, Swagger, MySQL Workbench</div>
            </div>
          </div>

          {/* Section: Projects */}
          <div className="resume-section-block">
            <h3 className="resume-section-title">PROJECTS</h3>

            <div className="resume-project-item">
              <div className="resume-project-head">
                <strong>Hospital Management System (HMS) | Microservices Architecture</strong>
              </div>
              <div className="resume-tech-line">Tech Stack: Java, Spring Boot, Microservices, REST APIs, Hibernate, JPA, MySQL</div>
              <ul className="resume-list">
                <li>Developed a comprehensive HMS covering patient registration, doctor management, appointments, OPD, billing, prescriptions, and core hospital workflows.</li>
                <li>Implemented ABHA integration for OTP verification, patient matching, ABHA linking, duplicate prevention, and reuse of existing patient UHIDs.</li>
                <li>Built RESTful APIs with layered architecture, validation, exception handling, and database integration using JPA/Hibernate and MySQL.</li>
              </ul>
            </div>

            <div className="resume-project-item">
              <div className="resume-project-head">
                <strong>Shoppers Hub — E-Commerce Microservices Platform</strong>
              </div>
              <div className="resume-tech-line">Tech Stack: Java, Spring Boot, Microservices, REST APIs, Kafka, ELK, Zipkin, MySQL, Docker, Kubernetes, Prometheus & Grafana</div>
              <ul className="resume-list">
                <li>Developed a scalable e-commerce backend with independently deployable services for product management, order processing, user management, busy-mode handling, and report generation.</li>
                <li>Implemented event-driven asynchronous communication using Kafka for inter-service messaging and improved service decoupling.</li>
                <li>Added centralized logging, distributed tracing, and monitoring using ELK, Zipkin, Prometheus, and Grafana; containerized services with Docker and Kubernetes.</li>
              </ul>
            </div>
          </div>

          {/* Section: Education */}
          <div className="resume-section-block">
            <h3 className="resume-section-title">EDUCATION</h3>
            <table className="resume-edu-table">
              <thead>
                <tr>
                  <th>Degree</th>
                  <th>Institution</th>
                  <th>Year</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {educationData.map((edu, i) => (
                  <tr key={i}>
                    <td>{edu.degree}</td>
                    <td>{edu.institution}</td>
                    <td>{edu.year}</td>
                    <td>{edu.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <style>{`
          .resume-modal-card {
            width: 100%;
            max-width: 850px;
            max-height: 90vh;
            display: flex;
            flex-direction: column;
            background: #0f172a;
            border: 1px solid rgba(16, 185, 129, 0.4);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.9);
          }

          .resume-modal-header {
            padding: 1.25rem 1.75rem;
            border-bottom: 1px solid var(--border-color);
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: rgba(15, 23, 42, 0.95);
          }

          .resume-title-group {
            display: flex;
            align-items: center;
            gap: 0.85rem;
          }

          .resume-icon {
            color: #10b981;
          }

          .modal-subtitle {
            font-size: 0.8rem;
            color: var(--text-muted);
          }

          .header-actions {
            display: flex;
            align-items: center;
            gap: 0.85rem;
          }

          .resume-modal-body {
            padding: 2.25rem;
            overflow-y: auto;
            background: #ffffff;
            color: #1f2937;
            font-family: 'Inter', sans-serif;
            border-bottom-left-radius: var(--radius);
            border-bottom-right-radius: var(--radius);
          }

          .resume-paper-header {
            border-bottom: 2px solid #10b981;
            padding-bottom: 1rem;
            margin-bottom: 1.25rem;
          }

          .resume-name {
            font-size: 1.8rem;
            font-weight: 800;
            color: #111827;
            margin-bottom: 0.2rem;
            letter-spacing: -0.02em;
          }

          .resume-headline {
            font-size: 0.85rem;
            font-weight: 700;
            color: #059669;
            margin-bottom: 0.6rem;
            letter-spacing: 0.05em;
          }

          .resume-contact-bar {
            display: flex;
            gap: 1.25rem;
            font-size: 0.8rem;
            color: #4b5563;
            flex-wrap: wrap;
          }

          .resume-contact-bar span {
            display: flex;
            align-items: center;
            gap: 0.3rem;
          }

          .resume-section-block {
            margin-bottom: 1.25rem;
          }

          .resume-section-title {
            font-size: 0.9rem;
            font-weight: 800;
            color: #111827;
            border-bottom: 1px solid #e5e7eb;
            padding-bottom: 0.25rem;
            margin-bottom: 0.6rem;
            letter-spacing: 0.05em;
          }

          .resume-text {
            font-size: 0.85rem;
            line-height: 1.5;
            color: #374151;
          }

          .resume-exp-top {
            display: flex;
            justify-content: space-between;
            font-size: 0.85rem;
            margin-bottom: 0.4rem;
          }

          .resume-list {
            padding-left: 1.2rem;
            font-size: 0.825rem;
            color: #374151;
            display: flex;
            flex-direction: column;
            gap: 0.3rem;
            line-height: 1.45;
          }

          .resume-skills-grid {
            font-size: 0.825rem;
            color: #374151;
            display: flex;
            flex-direction: column;
            gap: 0.3rem;
          }

          .resume-project-item {
            margin-bottom: 0.85rem;
          }

          .resume-project-head {
            font-size: 0.85rem;
            color: #111827;
          }

          .resume-tech-line {
            font-size: 0.775rem;
            font-style: italic;
            color: #4b5563;
            margin-bottom: 0.3rem;
          }

          .resume-edu-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.825rem;
          }

          .resume-edu-table th, .resume-edu-table td {
            border: 1px solid #e5e7eb;
            padding: 0.4rem 0.6rem;
            text-align: left;
          }

          .resume-edu-table th {
            background: #f9fafb;
            font-weight: 700;
          }

          @media print {
            body * {
              visibility: hidden;
            }
            #printable-resume, #printable-resume * {
              visibility: visible;
            }
            #printable-resume {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default ResumeModal;
