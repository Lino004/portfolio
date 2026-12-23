import type { CvProfile } from '@/types/content'
import type { CvSource, EducationSource, Translatable } from '@/types/content-source'

type Text = Translatable<string>

export const cvs: Record<CvProfile, CvSource> = {
  fullstack: {
    name: {
      fr: 'CV Fullstack',
      en: 'Fullstack resume',
    },
    description: {
      fr: 'Vision complète : front, back, données et DevOps.',
      en: 'Full picture: front end, back end, data and DevOps.',
    },
    title: {
      fr: 'Développeur Fullstack Senior - .NET / Vue.js',
      en: 'Senior Fullstack Developer - .NET / Vue.js',
    },
    summary: {
      fr: 'Développeur fullstack senior avec 8 ans d’expérience pour un éditeur SaaS français. Je conçois et fais évoluer des applications multi-tenant, de l’API ASP.NET Core jusqu’à l’interface Vue.js / TypeScript, avec PostgreSQL, Docker et des pipelines CI/CD. Habitué au travail à distance en équipe Agile, je recherche un CDI ou un CDD.',
      en: 'Senior fullstack developer with 8 years of experience for a French SaaS publisher. I design and evolve multi-tenant applications, from the ASP.NET Core API to the Vue.js / TypeScript interface, with PostgreSQL, Docker and CI/CD pipelines. Used to remote work in Agile teams, I am looking for a permanent or fixed-term role.',
    },
    skills: [
      {
        name: 'Backend',
        items: [
          'C#',
          'ASP.NET Core',
          'EF Core',
          '.NET Framework',
          'Node.js',
          'Express',
          'Sequelize',
        ],
      },
      {
        name: 'Frontend',
        items: [
          'Vue.js 2 & 3 (Composition API)',
          'TypeScript',
          'Nuxt',
          'Quasar',
          'React',
          'TailwindCSS',
        ],
      },
      {
        name: {
          fr: 'Données',
          en: 'Data',
        },
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Directus'],
      },
      {
        name: {
          fr: 'DevOps & tests',
          en: 'DevOps & testing',
        },
        items: ['Docker', 'GitLab CI/CD', 'Azure DevOps', 'GitHub', 'Cypress'],
      },
      {
        name: {
          fr: 'Architecture & méthodes',
          en: 'Architecture & methods',
        },
        items: {
          fr: [
            'SaaS multi-tenant',
            'API REST',
            'Architecture N-tiers',
            'Agile',
            'Pair programming',
          ],
          en: [
            'Multi-tenant SaaS',
            'REST APIs',
            'N-tier architecture',
            'Agile',
            'Pair programming',
          ],
        },
      },
      {
        name: {
          fr: 'Outils',
          en: 'Tools',
        },
        items: ['Visual Studio', 'VS Code', 'Git', 'DBeaver', 'Claude Code', 'Cursor'],
      },
    ],
    experiences: ['quadra', 'dakartech', 'teamwell', 'upwork', 'bundlee', 'cerco'],
    project: {
      fr: [
        'Application conçue, développée et mise en production de bout en bout',
        'Backend Directus avec extensions personnalisées et intégration d’une API WhatsApp externe',
        'Front-end Vue.js en PWA',
        'Hébergement sur VPS : Docker Compose, Caddy en reverse proxy, mails transactionnels via un serveur Postal auto-hébergé',
      ],
      en: [
        'App designed, built and shipped to production end to end',
        'Directus backend with custom extensions and external WhatsApp API integration',
        'Vue.js PWA front end',
        'VPS hosting: Docker Compose, Caddy reverse proxy, transactional emails via a self-hosted Postal server',
      ],
    },
    educationCount: 3,
  },
  frontend: {
    name: {
      fr: 'CV Frontend',
      en: 'Frontend resume',
    },
    description: {
      fr: 'Focus Vue 3, TypeScript, Nuxt et Quasar.',
      en: 'Focus on Vue 3, TypeScript, Nuxt and Quasar.',
    },
    title: {
      fr: 'Développeur Front-end Senior - Vue.js / TypeScript',
      en: 'Senior Front-end Developer - Vue.js / TypeScript',
    },
    summary: {
      fr: 'Développeur front-end senior spécialisé Vue.js, avec 8 ans d’expérience sur des applications SaaS. Je construis des interfaces Vue 2 et Vue 3 (Composition API, TypeScript) maintenables et performantes, avec une bonne maîtrise de React. Ma pratique du backend (ASP.NET Core, Node.js) me permet de travailler efficacement avec les équipes API. Je recherche un CDI ou un CDD.',
      en: 'Senior front-end developer specialised in Vue.js, with 8 years of experience on SaaS applications. I build maintainable, performant Vue 2 and Vue 3 interfaces (Composition API, TypeScript), with solid React skills. My backend practice (ASP.NET Core, Node.js) lets me work efficiently with API teams. I am looking for a permanent or fixed-term role.',
    },
    skills: [
      {
        name: 'Vue.js',
        items: ['Vue 2 & 3 (Composition API)', 'Nuxt', 'Quasar', 'Vue Query', 'Gridsome'],
      },
      {
        name: {
          fr: 'Langages',
          en: 'Languages',
        },
        items: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
      },
      {
        name: {
          fr: 'Autres frameworks',
          en: 'Other frameworks',
        },
        items: ['React'],
      },
      {
        name: 'UI',
        items: ['TailwindCSS', 'Bulma', 'Bootstrap', 'Responsive design', 'Material Design'],
      },
      {
        name: {
          fr: 'Qualité & tests',
          en: 'Quality & testing',
        },
        items: {
          fr: ['ESLint', 'Cypress', 'Tests unitaires', 'Refactorisation par composant'],
          en: ['ESLint', 'Cypress', 'Unit tests', 'Component refactoring'],
        },
      },
      {
        name: {
          fr: 'Intégration',
          en: 'Integration',
        },
        items: {
          fr: ['API REST', 'Directus', 'Firebase'],
          en: ['REST APIs', 'Directus', 'Firebase'],
        },
      },
      {
        name: {
          fr: 'Outillage',
          en: 'Tooling',
        },
        items: [
          'Git',
          'GitLab CI/CD',
          'Azure DevOps',
          'Docker',
          'VS Code',
          'Claude Code',
          'Cursor',
        ],
      },
      {
        name: {
          fr: 'Notions backend',
          en: 'Backend basics',
        },
        items: ['ASP.NET Core', 'Node.js', 'Express', 'PostgreSQL'],
      },
    ],
    experiences: ['quadra', 'dakartech', 'teamwell', 'upwork', 'bundlee', 'cerco'],
    project: {
      fr: [
        'Front-end Vue.js en PWA, en production',
        'Consommation d’une API Directus avec extensions personnalisées',
        'Intégration d’une API WhatsApp externe',
        'Projet mené de bout en bout, jusqu’au déploiement sur VPS (Docker Compose, Caddy)',
      ],
      en: [
        'Vue.js PWA front end, in production',
        'Consumes a Directus API with custom extensions',
        'External WhatsApp API integration',
        'Project led end to end, up to VPS deployment (Docker Compose, Caddy)',
      ],
    },
    educationCount: 2,
  },
  backend: {
    name: {
      fr: 'CV Backend',
      en: 'Backend resume',
    },
    description: {
      fr: 'Focus Node.js, ASP.NET Core, PostgreSQL et architecture.',
      en: 'Focus on Node.js, ASP.NET Core, PostgreSQL and architecture.',
    },
    title: {
      fr: 'Développeur Backend Senior - Node.js / .NET',
      en: 'Senior Backend Developer - Node.js / .NET',
    },
    summary: {
      fr: 'Développeur backend senior avec 8 ans d’expérience. Je développe des API avec Node.js (Express, Sequelize, Directus) et ASP.NET Core sur des architectures SaaS multi-tenant, avec PostgreSQL. J’ai conçu et mis en production des applications de bout en bout, de l’API au déploiement sur VPS avec Docker. Ma pratique du front-end Vue.js facilite la collaboration avec les équipes produit. Je recherche un CDI ou un CDD.',
      en: 'Senior backend developer with 8 years of experience. I build APIs with Node.js (Express, Sequelize, Directus) and ASP.NET Core on multi-tenant SaaS architectures, with PostgreSQL. I have designed and shipped applications end to end, from the API to VPS deployment with Docker. My Vue.js front-end practice makes collaboration with product teams easier. I am looking for a permanent or fixed-term role.',
    },
    skills: [
      {
        name: 'Node.js',
        items: ['Express', 'Sequelize', 'Directus (extensions)', 'Handlebars'],
      },
      {
        name: '.NET',
        items: ['C#', 'ASP.NET Core', 'EF Core', '.NET Framework'],
      },
      {
        name: {
          fr: 'Bases de données',
          en: 'Databases',
        },
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'],
      },
      {
        name: 'Architecture',
        items: {
          fr: [
            'SaaS multi-tenant',
            'API REST',
            'Architecture N-tiers',
            'Intégration d’API tierces (WhatsApp)',
          ],
          en: [
            'Multi-tenant SaaS',
            'REST APIs',
            'N-tier architecture',
            'Third-party API integration (WhatsApp)',
          ],
        },
      },
      {
        name: 'DevOps & infra',
        items: {
          fr: [
            'Docker',
            'Docker Compose',
            'GitLab CI/CD',
            'Azure DevOps',
            'Caddy',
            'VPS Linux',
            'Postal auto-hébergé',
          ],
          en: [
            'Docker',
            'Docker Compose',
            'GitLab CI/CD',
            'Azure DevOps',
            'Caddy',
            'Linux VPS',
            'Self-hosted Postal',
          ],
        },
      },
      {
        name: {
          fr: 'Tests',
          en: 'Testing',
        },
        items: {
          fr: ['Tests unitaires et d’intégration', 'Cypress'],
          en: ['Unit & integration tests', 'Cypress'],
        },
      },
      {
        name: 'Front-end',
        items: ['Vue.js 3', 'TypeScript', 'PWA'],
      },
      {
        name: {
          fr: 'Outils',
          en: 'Tools',
        },
        items: ['Git', 'Visual Studio', 'VS Code', 'DBeaver', 'Claude Code', 'Cursor'],
      },
    ],
    experiences: ['quadra', 'dakartech', 'teamwell', 'bundlee', 'upwork', 'cerco'],
    project: {
      fr: [
        'Backend Directus avec développement d’extensions personnalisées',
        'Intégration d’une API WhatsApp externe',
        'Front-end Vue.js en PWA',
        'Hébergement sur VPS : Docker Compose, Caddy en reverse proxy, mails transactionnels via un serveur Postal auto-hébergé',
      ],
      en: [
        'Directus backend with custom extensions',
        'External WhatsApp API integration',
        'Vue.js PWA front end',
        'VPS hosting: Docker Compose, Caddy reverse proxy, transactional emails via a self-hosted Postal server',
      ],
    },
    educationCount: 2,
  },
}

export const education: EducationSource[] = [
  {
    title: {
      fr: 'Master Conception et Développement de Solutions Digitales',
      en: 'Master’s in Digital Solutions Design and Development',
    },
    school: 'ISM Dakar, Digital Campus',
    start: '2020-10',
    end: '2023-06',
  },
  {
    title: {
      fr: 'Licence Télécommunications et Réseaux Informatiques',
      en: 'Bachelor’s in Telecommunications and Computer Networks',
    },
    school: 'Institut Cerco, Cotonou',
    start: '2014-10',
    end: '2017-06',
  },
  {
    title: {
      fr: 'Baccalauréat série C',
      en: 'Baccalaureate, Mathematics & Science (série C)',
    },
    school: 'Collège Davié, Porto-Novo',
    start: '2013-10',
    end: '2014-06',
  },
]

export const languages: { name: Text; level: Text }[] = [
  {
    name: {
      fr: 'Français',
      en: 'French',
    },
    level: {
      fr: 'Courant',
      en: 'Fluent',
    },
  },
  {
    name: {
      fr: 'Anglais',
      en: 'English',
    },
    level: {
      fr: 'Intermédiaire, technique courant',
      en: 'Intermediate, fluent technical',
    },
  },
  {
    name: 'Yoruba',
    level: {
      fr: 'Parlé',
      en: 'Spoken',
    },
  },
]

export const interests: Text = {
  fr: 'Basketball, mangas, lecture',
  en: 'Basketball, manga, reading',
}

export const updated: Text = {
  fr: 'Mis à jour en décembre 2026',
  en: 'Updated December 2026',
}
