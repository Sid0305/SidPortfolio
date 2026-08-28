export const personalDetails = {
  name: "Siddharth Bharti",
  role: "Java Backend Developer | Spring Boot | Microservices",
  badge: "Backend Developer",
  tagline: "Passionate about building scalable, secure and high-performance backend systems using Java, Spring Boot and modern technologies.",
  email: "siddharthbharti032587@gmail.com",
  phone: "+91-6202542188",
  location: "Ghaziabad, Uttar Pradesh, India",
  github: "https://github.com/Sid0305",
  linkedin: "https://www.linkedin.com/in/siddharth-bharti-590ab9380/",
  twitter: "https://twitter.com/siddharth_bharti",
  aboutSummary: `I'm a Java Backend Developer with 3+ months of professional experience building scalable and reliable backend systems using Java, Spring Boot, and Microservices. I love solving real-world problems, designing clean APIs, optimizing database queries, and expanding my knowledge in distributed systems.`,
  careerFocus: [
    "Java Backend Development",
    "Spring Boot & Microservices",
    "RESTful API Design & Security",
    "Database Optimization & ORM",
    "Event-Driven Architecture (Kafka)",
    "DevOps, Docker & Monitoring"
  ],
  stats: [
    { label: "Months Experience", value: "3+", icon: "Briefcase" },
    { label: "Projects Completed", value: "3+", icon: "Code2" },
    { label: "Technologies", value: "10+", icon: "Cpu" },
    { label: "Dedication", value: "100%", icon: "Zap" }
  ]
};

export const skillsData = [
  {
    category: "Programming",
    icon: "Code",
    color: "#3b82f6",
    skills: [
      { name: "Java", level: 90, desc: "Core Java, OOP, Collections, Multithreading, Streams API" }
    ]
  },
  {
    category: "Backend Development",
    icon: "Server",
    color: "#10b981",
    skills: [
      { name: "Spring Boot", level: 88, desc: "Dependency Injection, Spring MVC, Spring Data JPA, Security" },
      { name: "Servlets & JSP", level: 86, desc: "HTTP Servlets, Session Management, JSP Dynamic Rendering, MVC" },
      { name: "Microservices", level: 85, desc: "Service Discovery, Gateway, Circuit Breaker, Inter-service Comm" },
      { name: "REST APIs", level: 92, desc: "API Design, DTO Pattern, Validation, Exception Handling" },
      { name: "Hibernate / JPA", level: 88, desc: "ORM, Entity Mapping, HQL, Transactions, Query Optimization" }
    ]
  },
  {
    category: "Databases",
    icon: "Database",
    color: "#f59e0b",
    skills: [
      { name: "MySQL", level: 88, desc: "Relational Schema, Indexing, Transactions, Stored Procedures" },
      { name: "PostgreSQL", level: 85, desc: "Relational DB, Complex Queries, ACID Compliance, Sequences" },
      { name: "MongoDB", level: 75, desc: "NoSQL Collections, Document Store, Aggregation Pipelines" }
    ]
  },
  {
    category: "Messaging & Async",
    icon: "Radio",
    color: "#ec4899",
    skills: [
      { name: "Kafka", level: 80, desc: "Topics, Producers, Consumers, Event-Driven Architecture" }
    ]
  },
  {
    category: "DevOps & Observability",
    icon: "Layers",
    color: "#8b5cf6",
    skills: [
      { name: "Docker", level: 82, desc: "Containerization, Dockerfile, Docker Compose" },
      { name: "Kubernetes", level: 72, desc: "Deployments, Services, Pods, Configuration" },
      { name: "ELK Stack", level: 78, desc: "Elasticsearch, Logstash, Kibana Centralized Logging" },
      { name: "Zipkin", level: 80, desc: "Distributed Tracing, Latency Profiling" },
      { name: "Prometheus & Grafana", level: 78, desc: "Metrics Collection, Custom Dashboards & Alerting" }
    ]
  },
  {
    category: "Tools & Ecosystem",
    icon: "Wrench",
    color: "#06b6d4",
    skills: [
      { name: "Git & GitHub", level: 90, desc: "Version Control, Branching, Pull Requests" },
      { name: "IntelliJ IDEA / Eclipse", level: 92, desc: "IDE Workflows, Debugging, Profiling" },
      { name: "Postman & Swagger", level: 90, desc: "API Testing, OpenAPI Documentation" },
      { name: "MySQL Workbench / pgAdmin", level: 88, desc: "Visual Database Design & Administration" }
    ]
  }
];

export const projectsData = [
  {
    id: "hms",
    title: "Hospital Management System (HMS)",
    subtitle: "Microservices Architecture",
    tag: "Featured System",
    badgeColor: "#10b981",
    shortDesc: "Comprehensive microservices-based HMS covering patient registration, doctor schedules, OPD, billing, prescriptions, and government ABHA integration.",
    fullDesc: "Developed an enterprise-grade Hospital Management System designed with microservices architecture to manage patient lifecycles, appointments, medical records, and billing seamlessly across multi-department healthcare environments.",
    techStack: ["Java", "Spring Boot", "Microservices", "REST APIs", "Hibernate", "JPA", "MySQL", "ABHA Gateway"],
    features: [
      "Patient Registration & Doctor Schedule Management with appointment booking workflows.",
      "Integrated OPD, billing, prescription management, and medical history modules.",
      "Implemented official ABHA (Ayushman Bharat Digital Mission) integration for OTP verification, patient matching, ABHA linking, and duplicate UHID prevention.",
      "Layered RESTful API architecture with strict validation, custom exception handling, and transaction management.",
      "Isolated database schemas per service using MySQL and Spring Data JPA for domain autonomy."
    ],
    architecture: {
      type: "Microservices",
      gateway: "Spring Cloud API Gateway",
      services: ["Patient Service", "Appointment Service", "OPD & Prescription Service", "Billing Service", "ABHA Gateway Service"],
      database: "MySQL Per Service"
    },
    github: "", // Private / Restricted access
    liveDemo: ""
  },
  {
    id: "shoppers-hub",
    title: "Shoppers Hub",
    subtitle: "E-Commerce Microservices & Observability",
    tag: "Microservices",
    badgeColor: "#3b82f6",
    shortDesc: "Scalable e-commerce backend built with Spring Boot microservices, Kafka event streaming, Docker, Kubernetes, and full ELK/Zipkin observability.",
    fullDesc: "An enterprise e-commerce platform built to handle high-concurrency traffic during peak shopping periods. Utilizes asynchronous event streaming via Kafka for order processing and complete distributed observability with ELK, Zipkin, Prometheus, and Grafana.",
    techStack: ["Java", "Spring Boot", "Microservices", "Kafka", "ELK Stack", "Zipkin", "Docker", "Kubernetes", "Prometheus", "Grafana", "MySQL"],
    features: [
      "Independently deployable microservices for Product Management, Order Processing, User Auth, and Automated Reporting.",
      "Event-driven asynchronous communication using Apache Kafka for order event propagation and inventory sync.",
      "Centralized logging via Elasticsearch, Logstash, and Kibana (ELK) with Zipkin distributed tracing for request latency analysis.",
      "Real-time cluster monitoring and metrics collection using Prometheus paired with interactive Grafana dashboards.",
      "Containerized all microservices using Docker and orchestrated deployments with Kubernetes manifests."
    ],
    architecture: {
      type: "Event-Driven Microservices",
      gateway: "Spring Cloud Gateway + Eureka Server",
      services: ["User Service", "Product Service", "Order Service", "Notification Service"],
      messaging: "Apache Kafka",
      observability: "ELK Stack + Zipkin Tracing + Prometheus + Grafana"
    },
    github: "https://github.com/Sid0305/shopershub_Microservice",
    liveDemo: ""
  },
  {
    id: "ecommerce-servlet",
    title: "E-Commerce Web Application",
    subtitle: "Servlet, JSP, Hibernate & PostgreSQL",
    tag: "Full-Stack Web App",
    badgeColor: "#8b5cf6",
    shortDesc: "Full-stack e-commerce application built using Java Servlets, JSP, Hibernate ORM, and PostgreSQL. Features user auth, product catalog, cart processing, and order management.",
    fullDesc: "Developed an end-to-end e-commerce platform using Java Servlets, JSP (JavaServer Pages), Hibernate ORM, and PostgreSQL database. Enforces MVC architectural patterns with session management, custom DAO data access layers, transactional database operations, and dynamic JSP view rendering.",
    techStack: ["Java", "Servlets", "JSP", "Hibernate", "PostgreSQL", "HTML5", "CSS3", "JavaScript", "Maven", "Tomcat"],
    features: [
      "Built role-based user authentication and session management for Customers and Admins.",
      "Developed dynamic product catalog management with search, category filtering, and inventory updates.",
      "Implemented shopping cart management with session persistence and checkout payment flows.",
      "Configured Hibernate ORM mappings with PostgreSQL database for transactional data operations and entity relationships.",
      "Enforced clean MVC architecture separating Servlets (Controllers), JSP templates (Views), and Hibernate DAOs (Models)."
    ],
    architecture: {
      type: "MVC Web Application (Servlet + JSP)",
      gateway: "Apache Tomcat Web Server",
      services: ["User Auth Servlet", "Product Catalog Servlet", "Cart & Session Servlet", "Order Checkout Servlet"],
      messaging: "Hibernate ORM Data Access Layer",
      database: "PostgreSQL Database"
    },
    github: "https://github.com/Sid0305/E-Commerce",
    liveDemo: ""
  }
];

export const experienceData = [
  {
    role: "Java Backend Developer",
    company: "Professional Company Environment",
    location: "India",
    period: "3+ Months Professional Experience",
    type: "Full-Time",
    highlights: [
      "Worked on real-world Java/Spring Boot projects in a professional company environment, contributing to backend development, bug fixing, API changes, database-related tasks, testing, and existing application workflows.",
      "Worked with an enterprise-style Hospital Management System built around Microservices, handling interconnected modules and business workflows while maintaining existing functionality.",
      "Developed REST APIs using JPA/Hibernate, MySQL, validation, exception handling, and integration of patient-related services including ABHA verification and linking workflows.",
      "Participated in Agile development, code reviews, and API contract specifications for front-end integration."
    ]
  }
];

export const educationData = [
  {
    degree: "MCA (Master of Computer Applications)",
    institution: "AKTU (Dr. A.P.J. Abdul Kalam Technical University)",
    year: "2026",
    score: "83%",
    status: "Pursuing / Final Year",
    highlight: "Advanced Software Engineering, Cloud Architecture & Distributed Systems"
  },
  {
    degree: "BCA (Bachelor of Computer Applications)",
    institution: "CCSU (Chaudhary Charan Singh University)",
    year: "2024",
    score: "77%",
    status: "Completed",
    highlight: "Core Java, Database Management Systems, Data Structures & Algorithms"
  },
  {
    degree: "12th (Senior Secondary)",
    institution: "JAC (Jharkhand Academic Council)",
    year: "2021",
    score: "69%",
    status: "Completed",
    highlight: "Physics, Chemistry, Mathematics"
  },
  {
    degree: "10th (High School)",
    institution: "CBSE (Central Board of Secondary Education)",
    year: "2019",
    score: "73%",
    status: "Completed",
    highlight: "Science, Mathematics, Computer Science"
  }
];
