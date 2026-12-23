import type { Messages } from '@/types/i18n'

const en: Messages = {
  header: {
    home: 'Lin·oo· - mhyad.com home',
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    menu: 'Menu',
    language: 'Language',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
  },
  nav: {
    about: 'About',
    stack: 'Stack',
    projects: 'Projects',
    experience: 'Experience',
    cv: 'CV',
    contact: 'Contact',
  },
  footer: { role: 'Fullstack Developer · Dakar' },
  breadcrumb: 'Breadcrumb',
  copyFailed: 'Could not copy: the link is in the address bar.',
  error: { text: 'The content could not be loaded.', retry: 'Try again' },
  home: {
    iam: 'I’m',
    seeProjects: 'See my projects',
    seeCv: 'See my resume',
    hello: 'Hello!',
    ring: 'FULLSTACK · VUE.JS · .NET · DAKAR · ',
    years: 'years of experience',
    codeComment: 'let’s build something',
    contactMe: 'Get in touch',
    allProjects: 'See all projects',
    current: 'Current',
    fullCv: 'See my full resume',
    openCv: 'Open',
    cvFeatures: ['3 profiles', 'A4 PDF', 'Shareable link', 'FR / EN'],
    intros: {
      projects:
        'A selection of products shipped and maintained in production, each detailed as problem, solution and stack.',
      experience: '8 years of work, often in parallel, on SaaS products.',
      cv: 'Browse my full resume online, pick the version that matches your needs, then download it as a PDF or share it.',
    },
    sections: {
      about: 'A fullstack developer used to products that run in production.',
      stack: 'Tools I use every day',
      projects: 'Projects I’ve worked on',
      experience: 'Experience',
      cv: 'My resume, tailored to your role',
      contact: 'Let’s talk about your next remote role',
    },
  },
  project: {
    featured: 'Featured project',
    inProduction: 'In production',
    problem: 'Problem',
    solution: 'Solution',
    visit: 'Visit site',
  },
  projects: {
    crumb: 'projects',
    title: 'Projects I’ve worked on',
    intro:
      'PWAs, multi-tenant SaaS, APIs and back offices: each project is presented with the problem, the shipped solution and the stack.',
    filter: 'Filter projects',
    all: 'All',
    count: { one: 'project', other: 'projects' },
    contact: 'Let’s talk about your project',
  },
  cv: {
    crumb: 'resume',
    title: 'My resume',
    intro: 'Pick the version that fits the role, then download it as a PDF (A4) or share the link.',
    profile: 'Resume profile',
    profiles: { fullstack: 'Fullstack', frontend: 'Frontend', backend: 'Backend' },
    share: 'Share',
    copied: 'Resume link copied',
    sheet: {
      summary: 'Profile',
      skills: 'Skills',
      experience: 'Professional experience',
      project: 'Personal project in production',
      education: 'Education',
      languages: 'Languages',
      interests: 'Interests',
    },
  },
  card: {
    crumb: 'card',
    title: 'My business card',
    intro:
      'All my contact details at a glance. Click an icon to open the link, flip the card to scan the QR code.',
  },
  notFound: {
    title: 'Page not found',
    text: 'This address doesn’t match any page on the site.',
    back: 'Back to home',
  },
}

export default en
