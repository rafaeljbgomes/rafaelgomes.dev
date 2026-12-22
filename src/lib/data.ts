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
  title: "Backend engineer",
  description:
    "I design and build backend services with Java and Spring Boot, with clear boundaries, tests and automated delivery.",
  goal: "I finished my Master’s in Software Engineering at ISEP in 2026 and I’m looking for a junior role in Porto, hybrid or remote.",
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
      "A therapy practice handles patients, appointments and private clinical notes. I wanted each part to change on its own, without exposing clinical data to the others.",
    contribution:
      "I built it alone: the four services, the Next.js app, sign-in with Keycloak, and the Docker and Kubernetes setup.",
    decisions: [
      "Each service owns its database. Clinical details never leave the clinical service.",
      "Appointment events are saved together with the appointment, then sent, so they aren’t lost if RabbitMQ is down.",
      "The session is kept in a cookie that page scripts can’t read.",
    ],
    outcome:
      "A working prototype that runs locally, with simulated notifications and made-up data. It is not ready for real patients.",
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
        kind: "diagram",
        src: "/projects/ClinicFlow/event-flow.png",
        alt: "The appointment service sends events through RabbitMQ to the clinical and notification services.",
        caption: "Part of the event flow. Services share events, never a database.",
        width: 1280,
        height: 860,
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
      lead: "A platform prototype for therapy practices. I designed and built four Spring Boot services, each with its own database, that talk through RabbitMQ events.",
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
      "An npm package runs with the same access as the rest of the page. If one is compromised, it can read storage or change shared code.",
    contribution:
      "I designed and built the Webpack plugin and the sandbox, then tested security, compatibility and speed.",
    decisions: [
      "Each package runs inside its own WebAssembly module, with its own QuickJS engine.",
      "A package gets no browser features unless the configuration allows them.",
      "The app keeps its normal imports. The plugin swaps in the sandboxed version during the build.",
    ],
    outcome:
      "It stopped the harmful effect in all three attack scenarios. Seven of the ten libraries kept over 80% of their original test results. The cost is speed: a Lodash test ran 1,351 times slower, or 78 times slower once calls were grouped. Graded 19/20.",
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
    role: "Backend developer, team of three",
    year: "2024",
    stack: ["Java", "Spring Boot", "RabbitMQ", "Docker Swarm", "Jenkins"],
    problem:
      "A library management system was a modular monolith: its modules were separate in the code, but still had to be deployed together.",
    contribution:
      "I built the Lending service from API to database, with its tests and Jenkins pipeline. I also set up the Docker Swarm deployment.",
    decisions: [
      "We used the Strangler Fig pattern to move the system to services one module at a time, instead of rewriting it at once.",
      "We used Attribute-Driven Design to decide where to split it.",
      "Services coordinate through RabbitMQ, using sagas for work that spans more than one.",
    ],
    outcome:
      "The modules now run as separate Spring Boot services. Mine has 59 automated tests.",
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
      lead: "A modular monolith turned into services, one module at a time.",
      stack: "Java, Spring Boot, RabbitMQ, Docker Swarm.",
    },
  },
  {
    id: "diabetes-literacy-assistant",
    role: "Full-stack developer, team of five",
    year: "2024",
    stack: ["Django REST", "React", "TypeScript", "PostgreSQL", "Docker", "GitHub Actions"],
    problem:
      "People with diabetes need to record readings, remember tasks and understand medical terms. The app puts these in one place.",
    contribution:
      "I reworked registration and sign-in, and built password reset, reminders and reports. I also wrote backend tests and reviewed teammates’ code.",
    decisions: [
      "Sign-in uses JWT tokens.",
      "API code is kept separate from business rules and data access.",
    ],
    outcome:
      "A working app, shown in the demo.",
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
      lead: "An app that helps people understand and track their diabetes. I worked on sign-in, reminders and reports.",
      stack: "Django REST, React, PostgreSQL.",
    },
  },
  {
    id: "mas-manager",
    role: "Researcher at GECAD",
    year: "2024",
    stack: ["Python", "Java", "Vue.js", "MongoDB", "JADE", "PEAK/SPADE"],
    problem:
      "The team built multi-agent systems with two frameworks, JADE and PEAK. As the systems grew in number and complexity, they became hard to manage without one central tool.",
    contribution:
      "I built three parts: a Java service for JADE, a Python service for PEAK, and the Vue.js interface.",
    decisions: [
      "Each framework has its own service. JADE and PEAK communicate in different ways, and a native service for each made that easier.",
      "MongoDB stores the agents, events and messages. With that much data, speed and scale mattered more than complex relations.",
    ],
    outcome:
      "One interface for both frameworks, tested with up to 10 agents and over 100 messages. Graded 18/20.",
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
    period: "Oct 2023 - Jun 2025",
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
  email: "rafaeljbgomes@gmail.com",
  location: "Arouca / Porto, Portugal",
  linkedin: "https://linkedin.com/in/rafaeljbgomes",
  github: "https://github.com/rafaeljbgomes",
};
