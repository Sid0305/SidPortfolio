# 🚀 Siddharth Bharti — Personal Developer Portfolio

<div align="center">

  <img src="https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />

  <br/><br/>

  <a href="https://siddharthportfolio-mu.vercel.app">
    <img src="https://img.shields.io/badge/🌐_Live_Demo-siddharthportfolio--mu.vercel.app-blue?style=for-the-badge" alt="Live Demo" />
  </a>
  <a href="https://github.com/Sid0305">
    <img src="https://img.shields.io/badge/GitHub-Sid0305-181717?style=for-the-badge&logo=github" alt="GitHub Profile" />
  </a>
  <a href="https://www.linkedin.com/in/siddharth-bharti-590ab9380/">
    <img src="https://img.shields.io/badge/LinkedIn-Siddharth_Bharti-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn" />
  </a>

</div>

---

## 📌 Overview

This repository contains the source code for the personal developer portfolio of **Siddharth Bharti** — **Java Backend Developer | Spring Boot | Microservices Specialist**.

Built with **React 19** and **Vite**, this application features a sleek dark mode design system, smooth glassmorphism UI components, interactive modals for deep project architecture reviews, dynamic resume preview with confetti animations, and full mobile responsiveness.

---

## ✨ Key Features

* **🎨 Sleek Dark Aesthetic**: Styled with custom CSS tokens, modern glassmorphism panels, gradient text highlights, and subtle micro-animations.
* **🚀 Deep Project Showcase & Architecture Modals**: Interactive detail modal allowing visitors to inspect system architecture designs, microservices components, database schemas, and feature lists.
* **📄 Interactive Resume Modal**: Integrated modal previewing career experience, MCA education details, and instant download actions with celebratory confetti effects (`canvas-confetti`).
* **💻 Comprehensive Tech Stack Categorization**: Visual progress meters categorizing Java, Spring Boot, Microservices, PostgreSQL, Kafka, Docker, Kubernetes, and Observability tools (ELK, Zipkin, Prometheus).
* **⚡ Single Source Data Architecture**: All content is centralized in `src/data/portfolioData.js` for easy updates and maintainability.
* **📱 Fully Responsive**: Seamless layout adaptivity across desktop, tablet, and mobile displays.

---

## 🛠️ Tech Stack & Dependencies

* **Core Framework**: React 19, Vite 8
* **Icons**: Lucide React (`lucide-react`)
* **Effects**: `canvas-confetti`
* **Linter**: Oxlint (`oxlint`)
* **Deployment**: Vercel (`vercel.json`)

---

## 📂 Project Structure

```text
Portfolio/
├── public/
│   ├── resume.pdf          # Resume document for modal viewer & download
│   └── favicon.svg         # Application icon
├── src/
│   ├── assets/             # Brand images and project assets
│   ├── components/         # Modular UI Components
│   │   ├── Navbar.jsx          # Responsive header & smooth scroll navigation
│   │   ├── Hero.jsx            # Introduction banner & call-to-action buttons
│   │   ├── About.jsx           # Bio, stats counter & career focus
│   │   ├── Skills.jsx          # Categorized technical skill bars
│   │   ├── Projects.jsx        # Project grid & filter tags
│   │   ├── ProjectModal.jsx    # Architectural deep-dive modal
│   │   ├── Experience.jsx      # Work history timeline
│   │   ├── Education.jsx       # Academic qualifications (MCA / BCA)
│   │   ├── ResumeModal.jsx     # Resume preview & download modal
│   │   ├── Contact.jsx         # Message form & direct contact links
│   │   ├── SocialIcons.jsx     # Reusable social media badges
│   │   └── Footer.jsx          # Footer & quick links
│   ├── data/
│   │   └── portfolioData.js    # Centralized portfolio data store
│   ├── App.jsx             # Main App layout & state wrapper
│   ├── App.css             # Component layout styles
│   ├── index.css           # Global CSS variables & design system tokens
│   └── main.jsx            # Entry point
├── package.json            # Project dependencies & npm scripts
├── vercel.json             # SPA rewrites & Vercel deployment config
└── README.md               # Project documentation
```

---

## 💻 Local Development Setup

### Prerequisites
* **Node.js** (v18 or higher recommended)
* **npm** or **yarn**

### Quick Start
1. **Clone the repository**:
   ```bash
   git clone https://github.com/Sid0305/SidPortfolio.git
   cd SidPortfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Preview production build locally**:
   ```bash
   npm run preview
   ```

---

## ⚙️ Updating Content

All personal info, skills, projects, work experience, and educational background are managed inside **`src/data/portfolioData.js`**. 

To update your details, simply modify the exported objects:
```javascript
export const personalDetails = {
  name: "Siddharth Bharti",
  role: "Java Backend Developer | Spring Boot | Microservices",
  email: "siddharthbharti032587@gmail.com",
  github: "https://github.com/Sid0305",
  linkedin: "https://www.linkedin.com/in/siddharth-bharti-590ab9380/",
  ...
};
```

---

## 🌐 Deployment

This application is optimized for one-click deployment on **Vercel**.

The repository includes a `vercel.json` routing configuration to handle Single Page Application (SPA) re-writes:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

---

## 👨‍💻 Author

**Siddharth Bharti**
* **GitHub**: [@Sid0305](https://github.com/Sid0305)
* **LinkedIn**: [Siddharth Bharti](https://www.linkedin.com/in/siddharth-bharti-590ab9380/)
* **Email**: siddharthbharti032587@gmail.com
* **Portfolio**: [siddharthportfolio-mu.vercel.app](https://siddharthportfolio-mu.vercel.app)

---

<div align="center">
  <sub>Designed & Developed with ❤️ by Siddharth Bharti</sub>
</div>
