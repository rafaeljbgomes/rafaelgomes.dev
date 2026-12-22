import {
  ContactInfo,
  Education,
  Experience,
  FocusArea,
  PersonalInfo,
  ProfileHighlight,
  Project,
  Skill,
} from "./types";

export const personalInfo: PersonalInfo = {
  name: "Rafael Gomes",
  title: "Junior Backend Engineer",
  subtitle: "Backend Engineering & DevOps Delivery",
  description:
    "I build backend services and reliable delivery workflows, with practical experience in APIs, data persistence, containers, CI/CD, and distributed-system design.",
  location: "Arouca / Porto, Portugal",
  availability: "Open to junior Backend Engineering, DevOps, Platform Engineering, and Secure Software roles",
};

export const profileHighlights: ProfileHighlight[] = [
  {
    value: "Backend",
    label: "Service design",
    detail: "APIs, domain logic, persistence, and dependable service integrations.",
  },
  {
    value: "DevOps",
    label: "Delivery discipline",
    detail: "Containers, CI/CD, automated checks, and repeatable deployment workflows.",
  },
  {
    value: "Systems",
    label: "Architecture thinking",
    detail: "Service boundaries and technical trade-offs that support reliable change.",
  },
];

export const focusAreas: FocusArea[] = [
  {
    title: "Backend engineering",
    eyebrow: "Service foundations",
    description:
      "Building maintainable APIs and service layers with clear domain logic, persistence, and integration contracts.",
    proof: [
      "Built Spring Boot and Django REST backends with explicit domain and service layers.",
      "Worked with relational and document databases in product and research projects.",
      "Focuses on clear contracts, testable business logic, and dependable integrations.",
    ],
    tools: ["Java", "Spring Boot", "Django REST", "Node.js", "PostgreSQL", "RabbitMQ"],
  },
  {
    title: "DevOps delivery",
    eyebrow: "From code to runtime",
    description:
      "Making software easier to build, validate, and deploy through containers, automated checks, and repeatable delivery workflows.",
    proof: [
      "Configured Docker and Docker Swarm deployment workflows for distributed services.",
      "Built Jenkins and GitHub Actions pipelines for automated validation.",
      "Uses automation to make changes safer, repeatable, and easier to review.",
    ],
    tools: ["Docker", "Docker Swarm", "Jenkins", "GitHub Actions", "Maven"],
  },
  {
    title: "Architecture decisions",
    eyebrow: "Systems clarity",
    description:
      "Designing service boundaries and integration patterns with explicit trade-offs for maintainability and reliability.",
    proof: [
      "Applied ADD, DDD, and clean-architecture practices to guide system decomposition.",
      "Worked with message-driven coordination and SAGA-style distributed flows.",
      "Connects architectural choices to reliability, delivery, and maintainability.",
    ],
    tools: ["Microservices", "ADD", "DDD", "SAGA", "Clean Architecture", "STRIDE"],
  },
];

export const skills: Skill[] = [
  { name: "Java", category: "languages" },
  { name: "Python", category: "languages" },
  { name: "TypeScript", category: "languages" },
  { name: "JavaScript", category: "languages" },
  { name: "SQL", category: "languages" },
  { name: "Spring Boot", category: "backend" },
  { name: "Django REST Framework", category: "backend" },
  { name: "Node.js / Express", category: "backend" },
  { name: "RabbitMQ", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "React", category: "frontend" },
  { name: "Angular", category: "frontend" },
  { name: "Vue.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Microservices", category: "architecture" },
  { name: "Event-driven architecture", category: "architecture" },
  { name: "Clean Architecture", category: "architecture" },
  { name: "DDD", category: "architecture" },
  { name: "ADD", category: "architecture" },
  { name: "Docker", category: "devops" },
  { name: "Docker Compose", category: "devops" },
  { name: "Docker Swarm", category: "devops" },
  { name: "Jenkins", category: "devops" },
  { name: "GitHub Actions", category: "devops" },
  { name: "Ansible", category: "devops" },
  { name: "WebAssembly sandboxing", category: "security" },
  { name: "npm supply-chain security", category: "security" },
  { name: "JWT / OAuth", category: "security" },
  { name: "STRIDE", category: "security" },
  { name: "OWASP ASVS", category: "security" },
  { name: "JMeter", category: "quality" },
  { name: "k6", category: "quality" },
  { name: "Vitest", category: "quality" },
  { name: "Mocha / Chai / Sinon", category: "quality" },
];

export const projects: Project[] = [
  {
    id: "clinicflow",
    role: "Full-stack & Backend Engineer",
    year: "2026",
    stack: ["Java", "Spring Boot", "PostgreSQL", "RabbitMQ", "Next.js", "Docker", "Helm", "Kubernetes", "Jenkins"],
    problem:
      "Therapy-practice workflows need clear ownership of patient, appointment, clinical, and notification responsibilities while keeping browser sessions and cross-service communication deliberate.",
    contribution:
      "I designed and implemented the local vertical slice across the Next.js BFF, five Spring Boot services, service-owned persistence, asynchronous notifications, and delivery tooling.",
    decisions: [
      "Kept domain logic behind Clean Architecture boundaries, with each service owning its database and Flyway migrations.",
      "Used a same-origin Next.js BFF with HttpOnly sessions and CSRF protection, while services validate signed JWT claims and enforce ownership rules.",
      "Connected services through RabbitMQ topic events with explicit contracts, then packaged the local stack with Docker Compose and Helm for Docker Desktop Kubernetes.",
    ],
    outcome:
      "An active, locally runnable portfolio prototype with psychologist, patient, appointment, clinical, and simulated-notification flows. It uses synthetic demonstration data and is not production clinical software.",
    media: [
      {
        kind: "screenshot",
        src: "/projects/ClinicFlow/Clinical.png",
        alt: "ClinicFlow clinical case screen.",
        caption: "A clinical case, with the care plan and session records.",
        width: 1337,
        height: 781,
      },
      {
        kind: "screenshot",
        src: "/projects/ClinicFlow/Patients.png",
        alt: "ClinicFlow patient list.",
        caption: "The patient list, with consent and status.",
        width: 1337,
        height: 777,
      },
      {
        kind: "screenshot",
        src: "/projects/ClinicFlow/Calendar.png",
        alt: "ClinicFlow session schedule.",
        caption: "The session schedule.",
        width: 1337,
        height: 777,
      },
    ],
    githubUrl: "https://github.com/rafaeljbgomes/ClinicFlow",
    featured: true,
    card: {
      title: "ClinicFlow",
      context: "2026, in progress",
      lead: "A platform prototype for therapy practices. I designed and built five Spring Boot services, each with its own database, that talk through RabbitMQ events.",
      stack: "Java, Spring Boot, PostgreSQL, RabbitMQ, Next.js and Kubernetes. The screen shows synthetic data.",
      image: {
        src: "/projects/ClinicFlow/Today.png",
        alt: "ClinicFlow’s Today screen with upcoming sessions, follow-ups and messages.",
        width: 1332,
        height: 777,
      },
    },
  },
  {
    id: "wasm-sandbox",
    role: "Security Tooling & Research Engineer",
    year: "2025-2026",
    stack: ["TypeScript", "Webpack", "WebAssembly", "QuickJS"],
    problem:
      "Browser applications rely on third-party npm packages that can execute with broad ambient capabilities, creating supply-chain risk.",
    contribution:
      "I built the Webpack integration, sandbox execution bridge, policy experiments, and performance-measurement workflow used to evaluate the approach.",
    decisions: [
      "Used QuickJS compiled to WebAssembly to isolate dependency execution.",
      "Built a JSON-RPC-style bridge between host code and sandboxed execution.",
      "Measured runtime overhead and compatibility constraints as part of the evaluation.",
    ],
    outcome:
      "The completed project provides a working isolation mechanism and evidence on the compatibility and performance trade-offs involved.",
    media: [
      {
        kind: "video",
        src: "/projects/webpack-wasm-sandbox/demo.mp4",
        poster: "/projects/webpack-wasm-sandbox/demo-poster.jpg",
        alt: "Demo of the WebAssembly sandbox plugin.",
        caption: "Demo: the same patched package, first without the plugin and then with it.",
        width: 1920,
        height: 1080,
      },
      {
        kind: "diagram",
        src: "/projects/webpack-wasm-sandbox/architecture-build-time.png",
        alt: "Build-time sequence diagram, in Portuguese.",
        caption: "At build time, the plugin reads the isolation policy and points imports to a generated proxy. The diagrams are in Portuguese.",
        width: 1196,
        height: 593,
      },
      {
        kind: "diagram",
        src: "/projects/webpack-wasm-sandbox/architecture-runtime.png",
        alt: "Runtime sequence diagram, in Portuguese.",
        caption: "At runtime, calls cross into the sandbox through a mediated layer, which only exposes the host features the policy allows.",
        width: 1411,
        height: 916,
      },
      {
        kind: "diagram",
        src: "/projects/webpack-wasm-sandbox/architecture-components.png",
        alt: "Component diagram, in Portuguese.",
        caption: "How the plugin, proxy, sandbox manager and isolated package connect.",
        width: 726,
        height: 1169,
      },
    ],
    githubUrl: "https://github.com/rafaeljbgomes/webpack-wasm-sandbox-plugin",
    featured: true,
    card: {
      title: "WebAssembly npm sandbox",
      context: "Master’s dissertation, 2025–2026",
      lead: "A Webpack plugin that runs selected npm packages inside a WebAssembly sandbox, to limit what a compromised package can reach.",
      stack: "TypeScript, Webpack, WebAssembly and QuickJS.",
      // Values shown by the project's own demo (demo.mp4), native run and isolated run.
      proof: [
        {
          label: "Without the plugin",
          call: "localStorage.getItem",
          key: "__security_image_attack__",
          value: "\"written-by-image-js\"",
          explanation: "The patched package wrote to the page’s storage.",
        },
        {
          label: "With the plugin",
          call: "localStorage.getItem",
          key: "__security_image_attack__",
          value: "null",
          explanation: "The same write was blocked.",
        },
      ],
    },
  },
  {
    id: "microservices-reengineering",
    role: "Backend & DevOps Engineer",
    year: "2024",
    stack: ["Java", "Spring Boot", "RabbitMQ", "Docker Swarm", "Jenkins"],
    problem:
      "A monolithic application needed clearer domain ownership, safer cross-service coordination, and a repeatable way to deploy distributed changes.",
    contribution:
      "I contributed to the service decomposition, implemented backend coordination patterns, and configured containerized delivery with Docker Swarm and Jenkins.",
    decisions: [
      "Applied Attribute-Driven Design to make service-boundary decisions explicit.",
      "Used RabbitMQ and SAGA-style coordination for cross-service consistency.",
      "Separated deployment concerns through container images and automated pipeline stages.",
    ],
    outcome:
      "Produced a working service-oriented platform with clearer domain boundaries, asynchronous coordination, and an automated deployment path.",
    media: [
      {
        kind: "diagram",
        src: "/projects/microservices-reengineering/VL_N2_P2.png",
        alt: "Component diagram of the services, their databases and the message broker.",
        caption: "Each service has its own database and talks to the others through a RabbitMQ message broker.",
        width: 1553,
        height: 519,
      },
      {
        kind: "diagram",
        src: "/projects/microservices-reengineering/VL_N3.png",
        alt: "Component diagram of the layers inside a service.",
        caption: "The layers inside a service, from routes and drivers down to the domain.",
        width: 2364,
        height: 1641,
      },
      {
        kind: "diagram",
        src: "/projects/microservices-reengineering/DomainModel.png",
        alt: "Domain model with books, authors, readers, lendings and fines.",
        caption: "The domain: a library with books, authors, readers and lendings.",
        width: 489,
        height: 671,
      },
    ],
    card: {
      title: "Microservices Reengineering",
      lead: "A monolith split into services with explicit boundaries and automated delivery.",
      stack: "Java, Spring Boot, RabbitMQ, Docker Swarm.",
    },
  },
  {
    id: "diabetes-literacy-assistant",
    role: "Backend, Integration & CI Engineer",
    year: "2024",
    stack: ["Django REST", "React", "TypeScript", "PostgreSQL", "Docker", "GitHub Actions"],
    problem:
      "The product needed to support diabetes-related tracking, guidance, and AI-assisted interactions while maintaining an accessible, structured user experience.",
    contribution:
      "I worked on backend service layers, JWT authentication, AI-assistant integration, and automated validation with GitHub Actions.",
    decisions: [
      "Separated REST APIs from persistence through domain models, service layers, and repositories.",
      "Implemented token-based authentication and prompt auditing around the AI assistant.",
      "Configured automated unit and integration checks for the delivery workflow.",
    ],
    outcome:
      "Delivered a structured backend foundation and automated validation workflow that supported safer iteration on the health-tech product.",
    media: [
      {
        kind: "video",
        src: "/projects/diabetes-literacy-assistant/labdsoft_demo2.mp4",
        poster: "/projects/diabetes-literacy-assistant/demo-poster.jpg",
        alt: "Demo of the Diabetes Literacy Assistant.",
        caption: "Demo of the app, in Portuguese: glossary, blood glucose records, reports and reminders.",
        width: 1920,
        height: 1080,
      },
    ],
    card: {
      title: "Diabetes Literacy Assistant",
      lead: "Backend, sign-in and automated checks for a patient-facing platform.",
      stack: "Django REST, React, PostgreSQL.",
    },
  },
  {
    id: "mas-manager",
    role: "Research Software Engineer",
    year: "2024",
    stack: ["Python", "Java", "Vue.js", "MongoDB", "JADE", "PEAK/SPADE"],
    problem:
      "Research teams needed a practical way to visualize and coordinate heterogeneous multi-agent systems operating across different frameworks.",
    contribution:
      "I implemented web-interface flows and communication bridges between agent frameworks, supporting lifecycle and transport-protocol experiments.",
    decisions: [
      "Bridged JADE and PEAK/SPADE through HTTP Message Transport Protocol experiments.",
      "Used Python, Java, and Vue.js to connect research models to an operational control surface.",
      "Documented technical behaviour and experimental findings for academic evaluation.",
    ],
    outcome:
      "Delivered a working management interface for the research prototype; the project received an 18/20 evaluation.",
    media: [
      {
        kind: "video",
        src: "/projects/MASManager/demonstração_PESTI.mp4",
        poster: "/projects/MASManager/demo-poster.jpg",
        alt: "Demo of the MAS Manager interface.",
        caption: "Demo: managing PEAK and JADE systems from one web interface.",
        width: 1920,
        height: 930,
      },
      {
        kind: "diagram",
        src: "/projects/MASManager/Diagramama_Componentes_v3.png",
        alt: "Component diagram of MAS Manager.",
        caption: "PEAK and JADE systems are each reached through their own component, behind a REST API.",
        width: 2872,
        height: 2464,
      },
      {
        kind: "diagram",
        src: "/projects/MASManager/Modelo_Dominio.png",
        alt: "Domain model of MAS Manager.",
        caption: "The domain model: systems, agents, communities and messages.",
        width: 3504,
        height: 1988,
      },
    ],
    card: {
      title: "MAS Manager",
      lead: "A research prototype at GECAD for monitoring multi-agent systems across frameworks.",
      stack: "Python, Java, Vue.js.",
    },
  },
];

export const experiences: Experience[] = [
  {
    id: "gecad-researcher",
    role: "Research Software Engineer",
    company: "GECAD",
    period: "Feb 2024 - Jun 2024",
    location: "Porto, Portugal",
    description:
      "Built research software for monitoring and coordinating distributed multi-agent systems.",
    highlights: [
      "Designed communication layers that bridged agent platforms using HTTP Message Transport Protocols.",
      "Built a dynamic Vue.js control panel backed by Python and Java services.",
      "Contributed to an applied research project evaluated at 18/20.",
    ],
    technologies: ["Python", "Java", "Vue.js", "Multi-agent systems", "Research prototype"],
  },
  {
    id: "nei-isep",
    role: "Technical Events & Community Collaborator",
    company: "NEI-ISEP",
    period: "Oct 2021 - Present",
    location: "Porto, Portugal",
    description:
      "Supported the ISEP informatics-engineering community through technical events, student outreach, and peer collaboration.",
    highlights: [
      "Coordinated logistics and student outreach for technical workshops and networking sessions.",
      "Supported a collaborative technical community through events and peer assistance.",
      "Contributed student perspective to organization planning and community initiatives.",
    ],
    technologies: ["Community Leadership", "Event Coordination", "Technical Workshops", "Teamwork"],
  },
];

export const education: Education[] = [
  {
    id: "masters-software-engineering",
    degree: "Master's Degree",
    field: "Software Engineering",
    institution: "Instituto Superior de Engenharia do Porto",
    period: "Sep 2024 - 2026",
    status: "completed",
    note: "Dissertation: WebAssembly-based isolation mechanisms for mitigating JavaScript and npm supply-chain attacks.",
  },
  {
    id: "bachelors-informatics-engineering",
    degree: "Bachelor's Degree",
    field: "Informatics Engineering",
    institution: "Instituto Superior de Engenharia do Porto",
    period: "Oct 2021 - Jul 2024",
    status: "completed",
    note: "Final Project: 18/20. Relevant foundations in computer networks and computer systems.",
  },
];

export const contactInfo: ContactInfo = {
  email: "rafaelgomes1973@gmail.com",
  location: "Arouca / Porto, Portugal",
  linkedin: "https://linkedin.com/in/rafael-gomes-42316928b",
  github: "https://github.com/rafaeljbgomes",
};
