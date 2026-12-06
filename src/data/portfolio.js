import heroPhoto from '../assets/hero.jpg';

/**
 * Single Source of Truth for Portfolio Content
 * All factual details are taken directly from Sagar Laxman Kamble's resume PDF.
 */
export const portfolioData = {
  profile: {
    name: 'Sagar Laxman Kamble',
    firstName: 'Sagar',
    initials: 'SLK',
    headline: 'Full Stack Developer | Java | React | JavaScript | REST APIs | MySQL',
    location: 'Pune, India',
    email: 'kamblesagar0127@gmail.com',
    availabilityText: 'Available for freelance projects',
    // Replace these placeholders with your live LinkedIn & scheduling links when ready
    linkedinUrl: 'https://www.linkedin.com',
    linkedinLabel: 'LinkedIn Profile (Update URL in src/data/portfolio.js)',
    bookCallUrl: '#contact',
    heroImage: heroPhoto,
    heroImageAlt: 'Portrait of Sagar Laxman Kamble, Full Stack Java and React Developer',
    typingRoles: [
      'Full Stack Java Developer',
      'REST API Developer',
      'React Developer',
      'ERPNext Backend Specialist',
    ],
    valueProposition:
      'I help businesses worldwide build reliable React interfaces, scalable Java & Python REST APIs, and tailored ERPNext workflows.',
    summary:
      'Full Stack Developer with hands-on experience in Java, REST APIs, MySQL and React, backed by a Full Stack Java Development certification. Developed and integrated RESTful APIs during a backend internship and built the React + Vite frontend for CyberShield AI. MCA graduate (CGPA 8.21) seeking to build reliable, end-to-end web applications.',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  heroChips: [
    { label: '{ }', title: 'Clean JSON & Architecture' },
    { label: '</>', title: 'React + Vite UI' },
    { label: 'API', title: 'RESTful Endpoints' },
    { label: 'SQL', title: 'MySQL Queries' },
    { label: 'Java', title: 'Core & Backend Java' },
  ],

  heroCodeSnippet: {
    filename: 'ProjectApiController.java',
    language: 'Java • Spring-style REST Endpoint',
    lines: [
      '@RestController',
      '@RequestMapping("/api/v1/projects")',
      'public class ProjectApiController {',
      '',
      '  private final ProjectService service;',
      '',
      '  @GetMapping("/{clientRegion}")',
      '  public ResponseEntity<ApiResult> list(@PathVariable String clientRegion) {',
      '    return ResponseEntity.ok(service.findActive(clientRegion));',
      '  }',
      '}',
    ],
  },

  about: {
    heading: 'Engineering dependable web products from database to browser.',
    paragraphs: [
      'Based in Pune, India, I hold a Master of Computer Applications (MCA, 2025, CGPA 8.21) from Anantrao Pawar College of Engineering and Research, Pune, and a Bachelor of Science (2023, CGPA 8.81) from The New College, Kolhapur.',
      'My technical foundation spans Java, JDBC, Python, MySQL, and modern React + Vite frontends. During my Java Backend Developer internship at ACISM Software Private Ltd (Jan 2025 – Jun 2025), I built and integrated RESTful APIs inside ERPNext modules and customized backend business logic for real-time operations.',
      'For international freelance clients across the US, UK, Europe, the Middle East, and Australia, I focus on clean code, transparent milestones, and reliable API-driven architecture.',
    ],
    // Strictly verifiable facts from the resume PDF only
    counters: [
      { value: 2, suffix: '', label: 'Featured Projects', detail: 'CyberShield AI & Job Portal' },
      { value: 2, suffix: '', label: 'Java Certifications', detail: 'Symbiosis & FuelForNation' },
      { value: 6, suffix: ' mo', label: 'Backend Internship', detail: 'ACISM Software Pvt Ltd' },
      { value: 21, suffix: '', label: 'Core Technical Skills', detail: 'Backend, Frontend & Cloud' },
    ],
  },

  // Strictly sourced from CORE SKILLS in the resume PDF, without fake percentages
  skillGroups: [
    {
      category: 'Backend',
      description: 'Server-side architecture, API design, and business logic.',
      skills: [
        { name: 'Java', level: 'Core Focus', ringArc: 90 },
        { name: 'REST APIs', level: 'Production', ringArc: 88 },
        { name: 'JDBC', level: 'Hands-on', ringArc: 82 },
        { name: 'Backend Development', level: 'Core Focus', ringArc: 88 },
        { name: 'Python', level: 'Applied', ringArc: 78 },
      ],
    },
    {
      category: 'Frontend',
      description: 'Responsive, accessible React interfaces built with Vite & Tailwind.',
      skills: [
        { name: 'React', level: 'Hands-on', ringArc: 85 },
        { name: 'JavaScript', level: 'Proficient', ringArc: 84 },
        { name: 'Tailwind CSS', level: 'Hands-on', ringArc: 86 },
        { name: 'Vite', level: 'Hands-on', ringArc: 84 },
        { name: 'HTML', level: 'Proficient', ringArc: 90 },
        { name: 'CSS', level: 'Proficient', ringArc: 88 },
        { name: 'JSON', level: 'Proficient', ringArc: 90 },
      ],
    },
    {
      category: 'Database & Cloud',
      description: 'Relational data modeling, SQL querying, and cloud readiness.',
      skills: [
        { name: 'MySQL', level: 'Hands-on', ringArc: 86 },
        { name: 'SQL', level: 'Proficient', ringArc: 86 },
        { name: 'Azure', level: 'Familiar', ringArc: 68 },
        { name: 'AWS', level: 'Familiar', ringArc: 68 },
      ],
    },
    {
      category: 'Tools & Engineering',
      description: 'Collaborative workflows, verification, and iterative delivery.',
      skills: [
        { name: 'Git', level: 'Workflow', ringArc: 85 },
        { name: 'API Testing', level: 'Internship Focus', ringArc: 86 },
        { name: 'Debugging', level: 'Hands-on', ringArc: 86 },
        { name: 'Agile', level: 'Team Delivery', ringArc: 82 },
        { name: 'Problem Solving', level: 'Core Strength', ringArc: 88 },
      ],
    },
  ],

  services: [
    {
      id: 'custom-web',
      title: 'Custom Web Application Development',
      description:
        'End-to-end web applications tailored to your business workflows with clean UI, responsive layouts, and maintainable architecture.',
      deliverables: ['Responsive UI', 'User Dashboards', 'Clean Codebase'],
      icon: 'LayoutGrid',
    },
    {
      id: 'rest-api',
      title: 'REST API & Backend Development',
      description:
        'Structured RESTful APIs in Java or Python with clean request validation, JSON contracts, and thorough API testing.',
      deliverables: ['RESTful Endpoints', 'JSON Contracts', 'API Testing'],
      icon: 'Server',
    },
    {
      id: 'full-stack',
      title: 'Full Stack Web Apps (React + Java/Python)',
      description:
        'Seamless integration between fast React + Vite frontends and dependable Java or Python backends backed by MySQL.',
      deliverables: ['React + Vite', 'Java / Python API', 'End-to-End Flow'],
      icon: 'Layers',
    },
    {
      id: 'erpnext',
      title: 'ERP / ERPNext Customization',
      description:
        'Custom backend services, business logic adjustments, and REST API integrations within ERPNext modules for real-time workflows.',
      deliverables: ['Module APIs', 'Business Logic', 'Data Processing'],
      icon: 'Workflow',
    },
    {
      id: 'database',
      title: 'Database Design',
      description:
        'Normalized MySQL schema design, optimized SQL queries, and reliable JDBC/backend data access layers.',
      deliverables: ['MySQL Schemas', 'SQL Queries', 'Data Integrity'],
      icon: 'Database',
    },
    {
      id: 'maintenance',
      title: 'Bug Fixing & Maintenance',
      description:
        'Systematic debugging, API troubleshooting, UI polish, and feature enhancements for existing Java, React, or Python codebases.',
      deliverables: ['Root-Cause Debugging', 'UI Fixes', 'API Reliability'],
      icon: 'Wrench',
    },
  ],

  // Strictly from PROJECTS in the resume PDF (no broken GitHub links)
  projects: [
    {
      id: 'cybershield-ai',
      title: 'CyberShield AI',
      category: 'Full Stack Security Platform',
      shortDescription:
        'AI-powered cybersecurity platform for virus scanning, email fraud detection, fake review filtering, and plagiarism checking.',
      fullDescription:
        'Developed an AI-powered cybersecurity platform bringing four verification capabilities together in one unified web interface: virus scanning, email fraud detection, fake review filtering, and plagiarism checking. Built the frontend using React + Vite and integrated REST APIs to connect the user interface cleanly with the Python and MySQL backend.',
      highlights: [
        'Developed an AI-powered cybersecurity platform for virus scanning, email fraud detection, fake review filtering, and plagiarism checking.',
        'Built the frontend with React + Vite and integrated REST APIs to connect the user interface with the Python and MySQL backend.',
      ],
      techStack: ['React', 'Vite', 'REST APIs', 'Python', 'MySQL', 'JSON'],
      role: 'Frontend & API Integration Developer',
      statusNote: 'Case study coming soon',
    },
    {
      id: 'job-learning-portal',
      title: 'Job and Learning Portal',
      category: 'Web Platform & Dashboards',
      shortDescription:
        'A combined job listing and learning platform featuring structured user dashboards built with Java, HTML, and CSS.',
      fullDescription:
        'Built a unified job listing and learning portal designed around user-friendly dashboards. Implemented using Java on the backend alongside clean HTML and CSS interfaces to help learners browse career opportunities and track learning content in one place.',
      highlights: [
        'Built a job listing and learning platform with user dashboards using Java, HTML, and CSS.',
        'Structured clean navigation between job listings, learning resources, and user dashboard views.',
      ],
      techStack: ['Java', 'HTML', 'CSS'],
      role: 'Full Stack Developer',
      statusNote: 'Case study coming soon',
    },
  ],

  timeline: [
    {
      type: 'Experience',
      period: 'Jan 2025 – Jun 2025',
      title: 'Java Backend Developer Intern',
      organization: 'ACISM Software Private Ltd, Pune',
      highlights: [
        'Developed and integrated RESTful APIs within ERPNext modules to support real-time backend operations and workflow efficiency.',
        'Customized backend services and business logic in ERPNext to improve system functionality and data processing.',
        'Collaborated with developers on debugging, API testing, and Agile-based implementation tasks.',
      ],
    },
    {
      type: 'Education',
      period: '2025',
      title: 'Master of Computer Applications (MCA)',
      organization: 'Anantrao Pawar College of Engineering and Research, Pune',
      badge: 'CGPA: 8.21',
      highlights: [
        'Focused on software engineering, Java backend systems, web technologies, and relational databases.',
      ],
    },
    {
      type: 'Certification',
      period: 'Certification',
      title: 'Full Stack Java Development',
      organization: 'Symbiosis Skills & Professional University, Pune',
      highlights: [
        'Comprehensive training across Java backend development, database connectivity, REST APIs, and frontend integration.',
      ],
    },
    {
      type: 'Certification',
      period: 'Certification',
      title: 'Core Java Course',
      organization: 'FuelForNation, Pune',
      highlights: [
        'Grounded in object-oriented programming, core Java syntax, collections, exception handling, and problem solving.',
      ],
    },
    {
      type: 'Education',
      period: '2023',
      title: 'Bachelor of Science',
      organization: 'The New College, Kolhapur',
      badge: 'CGPA: 8.81',
      highlights: [
        'Graduated with a strong academic foundation (CGPA 8.81) before pursuing MCA in Pune.',
      ],
    },
  ],

  process: {
    steps: [
      {
        step: '01',
        title: 'Discuss',
        description:
          'We clarify your goals, target users, core features, and timeline in a focused discovery chat.',
      },
      {
        step: '02',
        title: 'Plan',
        description:
          'I map out the database schema, REST API contracts, UI structure, and clear delivery milestones.',
      },
      {
        step: '03',
        title: 'Build',
        description:
          'Iterative development in Agile sprints with clean Java/Python APIs, React UI, and continuous testing.',
      },
      {
        step: '04',
        title: 'Deliver',
        description:
          'Thorough debugging, documentation, deployment support, and smooth handover ready for production.',
      },
    ],
    timezoneNote:
      'Working from Pune, India (IST / UTC+5:30) with flexible overlap hours for clients in the US, UK, Europe, the Middle East, and Australia—paired with concise written updates and reliable async communication.',
  },

  contact: {
    projectTypes: [
      'Custom Web Application',
      'REST API & Backend Development',
      'Full Stack (React + Java/Python)',
      'ERP / ERPNext Customization',
      'Database Design (MySQL)',
      'Bug Fixing & Maintenance',
    ],
    budgetRanges: [
      'Under $500 (Small Task / Fix)',
      '$500 – $1,500 (MVP / Module)',
      '$1,500 – $3,500 (Full Stack App)',
      '$3,500+ (Extended Engagement)',
      'Hourly / Retainer — Let’s Discuss',
    ],
    /**
     * FORM BACKEND SETUP (Formspree):
     * 1. Create a free account at https://formspree.io/ and create a new form.
     * 2. Copy your form endpoint URL (e.g., "https://formspree.io/f/yourFormId").
     * 3. Paste it into `formspreeEndpoint` below.
     * While `formspreeEndpoint` is empty, the form validates all inputs and shows
     * a realistic demo confirmation + direct mailto fallback so visitors are never stuck.
     */
    formspreeEndpoint: '',
  },
};
