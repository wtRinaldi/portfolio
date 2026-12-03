// Dates are 'YYYY-MM'; end: null means present. Content mirrors the current résumé.
export const roles = [
  {
    id: 'radiation-monitoring',
    company: 'Global Radiation Detection Company',
    via: 'Contract via Saragossa',
    title: 'Front-End Software Engineer',
    domain: 'Scientific',
    start: '2026-07',
    end: null,
    summary: 'Building the data analysis front end for a radiation-monitoring platform used at nuclear sites and other safety-critical environments.',
    highlights: [
      'Built most of the Data Analyst module (~3,500 lines): interactive nuclide, quality-control, spectrum, and state-of-health views in Vue 3, Nuxt 4, TypeScript, and Chart.js.',
      'Wrote a custom Chart.js error-bars plugin to show measurement confidence intervals, and added zoom, stepped time-series charts, and live graphs that show when a device disconnects.',
      'Created the front-end test suite in Vitest.',
      'Made charts readable without relying on color by adding point-shape series, and fixed SonarCloud accessibility issues.',
      'Designed a global unsaved-changes guard across settings, device, and grid-configuration forms to prevent data loss.',
      'Improved the accuracy of radiation readings with automatic scientific notation, per-device precision, and unit-conversion fixes.',
      'Building support for a new device type, and turned a device information panel into a shared component used by 6 device types.',
      'Upgraded Pinia from v2 to v4, patched a Node.js security vulnerability, and resolved SonarCloud code-quality issues.'
    ],
    stack: ['Vue 3', 'Nuxt 4', 'TypeScript', 'Chart.js', 'Vitest']
  },
  {
    id: 'taylormade',
    company: 'TaylorMade Golf',
    via: 'Contract via Eliassen Group',
    title: 'Senior Front-End Developer',
    domain: 'E-commerce',
    start: '2026-03',
    end: '2026-07',
    summary: 'Built an AI chat and AI Fitting experience inside a Salesforce Commerce Cloud storefront.',
    highlights: [
      'Developed a Vue.js AI chat (CHIP) and AI Fitting experience inside a Salesforce Commerce Cloud (SFRA) storefront.',
      'Applied WAI-ARIA patterns to dialogs, tabs, buttons, and chat logs, improving screen-reader use and keyboard navigation.',
      'Engineered chat behaviors (focus management, live regions, session persistence) so real-time AI responses never disrupted the user\'s place.',
      'Built reusable, accessible components and managed complex UI state for multi-mode, tabbed chat sessions.',
      'Worked with back-end and SFCC configuration teams to integrate chat features into the SFRA cartridge architecture.'
    ],
    stack: ['Vue', 'Salesforce Commerce Cloud', 'WAI-ARIA', 'Accessibility']
  },
  {
    id: 'zimmer-biomet',
    company: 'Zimmer Biomet',
    via: 'Contract via Pinnacle Partners',
    title: 'Senior Front-End Developer',
    location: 'Warsaw, IN',
    domain: 'Healthcare',
    start: '2024-08',
    end: '2026-02',
    summary: 'Front-end architect on award-winning clinical analytics and a greenfield internal publishing platform.',
    award: {
      title: '2025 GOLD Digital Health Award',
      detail: 'Zimmer Biomet\'s first. Category: Connected Digital Health, Clinical Decision Support Tool.'
    },
    projects: [
      {
        name: 'ZBEdge® Analytics',
        href: 'https://www.zimmerbiomet.com/en/products-and-solutions/zb-edge/zb-edge-analytics.html',
        kind: 'Clinical decision support platform',
        blurb: 'Turns real-time surgical and outcome data into personalized orthopedic care.',
        highlights: [
          'Built a high-performance UI for complex surgical datasets with Vue 3, Pinia, TypeScript, and Plotly.',
          'Architected dynamic data tables that help clinicians analyze large post-operative datasets and reach evidence-based decisions faster.',
          { text: 'Engineered a workaround for Plotly\'s limits to ship grouped floating bar charts for clinical insights.', link: { to: '/blog/plotly-bar-chart', label: 'How it works' } },
          'Built the company\'s first front-end test suite, establishing a QA pipeline that improved reliability.',
          'Designed reusable, context-aware modals that surface the right data across the app.',
          'Worked with product managers, clinical experts, and back-end engineers to fit the UI to surgical workflows.'
        ]
      },
      {
        name: 'EPUB content platform',
        kind: 'Greenfield internal tool',
        metric: { value: '$500K', label: 'saved per year in licensing fees' },
        blurb: 'Create, edit, translate, and distribute physician education materials.',
        highlights: [
          'Led development of the greenfield app that replaced a third-party license.',
          'Integrated multi-language translation workflows and streamlined distribution across internal platforms.',
          'Recognized internally as a bar-raising tool, praised for its performance and usability.'
        ]
      }
    ],
    stack: ['Vue 3', 'Pinia', 'TypeScript', 'Plotly'],
    quoteFrom: 'Ethan S.'
  },
  {
    id: 'semsee',
    company: 'Semsee',
    title: 'Front-End Developer II',
    location: 'Brooklyn, NY',
    domain: 'Insurance',
    start: '2022-12',
    end: '2024-02',
    summary: 'Refined and scaled a React platform for quoting commercial insurance.',
    highlights: [
      'Redesigned core areas of the front-end architecture, improving performance and cutting technical debt.',
      'Established a scalable front-end testing strategy that lowered production defect rates.',
      'Led the MUI integration, consolidating UI patterns, removing redundant dependencies, and speeding up feature delivery.',
      'Partnered with Product and back-end teams on new features and simplified complex workflows.'
    ],
    stack: ['React', 'MUI', 'Testing strategy'],
    quoteFrom: 'Nathan B.'
  },
  {
    id: 'interactive-brokers',
    company: 'Interactive Brokers',
    title: 'Front-End Developer',
    location: 'Greenwich, CT',
    domain: 'Finance',
    start: '2022-05',
    end: '2022-12',
    summary: 'Worked on the shared Vue component library behind the firm\'s applications.',
    highlights: [
      'Maintained and enhanced a shared Vue component library used across multiple applications.',
      'Resolved critical issues in core components, improving performance and UX across the platform.',
      'Proposed and advocated a micro front-end architecture for more modular development across teams.'
    ],
    stack: ['Vue', 'Component library', 'Micro front-ends']
  },
  {
    id: 'sittercity',
    company: 'Sittercity',
    title: 'Senior Front-End Software Engineer',
    location: 'Chicago, IL',
    domain: 'Marketplace',
    start: '2022-01',
    end: '2022-05',
    summary: 'Technical lead of the SEO & Page Speed squad.',
    highlights: [
      'Led the squad\'s initiatives to improve site performance and search visibility.',
      'Mentored junior engineers in Vue and Nuxt development.',
      'Built responsive, intuitive interfaces that worked well across devices.'
    ],
    stack: ['Vue', 'Nuxt', 'SEO', 'Core Web Vitals']
  },
  {
    id: 'castlebranch',
    company: 'CastleBranch',
    title: 'Front-End Developer II',
    location: 'Wilmington, NC',
    domain: 'Compliance',
    start: '2018-12',
    end: '2021-10',
    summary: 'Led front-end delivery for a compliance SaaS product and the team building it.',
    highlights: [
      'Led delivery of new applications and features in Vue 2 and Vuetify, mentoring the developers on the team.',
      'Designed, built, and packaged a reusable component library consumed across multiple applications.',
      'Introduced Storybook as the shared component docs and development environment.',
      'Reviewed UX designs for feasibility, recommending changes that improved usability and reduced complexity.',
      'Led refactors that removed dependence on costly third-party frameworks.',
      'Improved accessibility and performance across the applications.'
    ],
    stack: ['Vue 2', 'Vuetify', 'Storybook', 'Accessibility'],
    quoteFrom: 'Aaron W.'
  },
  {
    id: 'vanguard',
    company: 'Vanguard',
    via: 'Contract via LiquidHub',
    title: 'Front-End Developer',
    location: 'Malvern, PA',
    domain: 'Finance',
    start: '2016-08',
    end: '2017-11',
    summary: 'Built financial interfaces for Vanguard Personal Advisor Services.',
    highlights: [
      'Developed intricate financial interfaces with AngularJS and Java.',
      'Reached 100% code coverage with JUnit, Cucumber, and Jasmine tests.',
      'Translated technical specifications and design concepts into working features.'
    ],
    stack: ['AngularJS', 'Java', 'Jasmine', 'Cucumber'],
    quoteFrom: 'Salim E.'
  }
]

export const sideRoles = [
  {
    id: 'udacity',
    company: 'Udacity',
    title: 'Mentor & Project Reviewer (freelance)',
    start: '2016-01',
    end: '2022-01',
    years: '2016 – 2022',
    metric: { value: '2,100+', label: 'student projects reviewed' },
    summary: 'Reviewed front-end nanodegree projects and was recognized as a top-performing mentor for the quality of feedback and career guidance.'
  },
  {
    id: 'av',
    company: 'Residential automation & AV',
    title: 'Systems programmer & installer',
    years: '2001 – 2012',
    summary: 'Programmed home automation and custom control interfaces for high-end residential clients around Philadelphia.'
  }
]

export const toolkit = [
  { label: 'Frameworks & languages', items: ['Vue 2 / 3', 'Nuxt', 'React', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3'] },
  { label: 'Data visualization', items: ['Plotly.js', 'Chart.js', 'SVG'] },
  { label: 'State management', items: ['Pinia', 'Vuex', 'Redux', 'TanStack Query'] },
  { label: 'UI & styling', items: ['Tailwind CSS', 'Vuetify', 'MUI', 'Quasar', 'Storybook'] },
  { label: 'Testing', items: ['Jest', 'Jasmine', 'Cucumber (BDD)'] },
  { label: 'Architecture', items: ['REST', 'GraphQL', 'SPAs', 'Micro front-ends'] }
]
