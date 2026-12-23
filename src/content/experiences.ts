import type { ExperienceSource } from '@/types/content-source'

/** Même texte dans les trois CV. */
const teaching: ExperienceSource['cv']['fullstack'] = {
  role: {
    fr: 'Formateur Git/GitHub et JavaScript',
    en: 'Git/GitHub and JavaScript Instructor',
  },
  highlights: {
    fr: ['Cours de versionning avec Git et GitHub (12 h)', 'Cours de JavaScript (24 h)'],
    en: ['Version control course with Git and GitHub (12 h)', 'JavaScript course (24 h)'],
  },
}

/** Dans l'ordre d'affichage de l'accueil. */
const experiences: ExperienceSource[] = [
  {
    id: 'quadra',
    company: 'Quadra Diffusion',
    place: 'Villeneuve-d’Ascq, France (remote)',
    start: '2018-12',
    end: '2026-12',
    role: {
      fr: 'Développeur Fullstack Senior',
      en: 'Senior Fullstack Developer',
    },
    summary: {
      fr: 'Développement d’Affixe, SaaS multi-tenant de référence pour l’affichage publicitaire en France : API ASP.NET Core / EF Core sur PostgreSQL, application Node.js de gestion des utilisateurs, interfaces Vue.js / TypeScript et CI/CD Azure DevOps.',
      en: 'Development of Affixe, a leading multi-tenant SaaS for outdoor advertising in France: ASP.NET Core / EF Core APIs on PostgreSQL, a Node.js user management app, Vue.js / TypeScript interfaces and Azure DevOps CI/CD.',
    },
    cv: {
      fullstack: {
        role: {
          fr: 'Développeur Fullstack .NET / Vue.js',
          en: 'Fullstack Developer .NET / Vue.js',
        },
        highlights: {
          fr: [
            'Développement d’une plateforme SaaS multi-tenant, du backend au frontend',
            'Analyse des besoins et rédaction des spécifications techniques',
            'Conception et évolution d’API REST en ASP.NET Core / EF Core sur PostgreSQL',
            'Conception d’une application Node.js de gestion des utilisateurs (Express, Sequelize, PostgreSQL), avec génération de PDF via Handlebars',
            'Développement d’interfaces Vue.js et TypeScript',
            'Déploiement continu des applications via Azure DevOps (CI/CD)',
            'Tests unitaires et d’intégration, tests end-to-end avec Cypress',
            'Maintenance corrective et évolutive des applications en production, rédaction de la documentation technique',
            'Travail en équipe Agile à distance : rituels, pair programming, support client',
            'Responsable de la structure locale de Quadra Diffusion à Dakar',
          ],
          en: [
            'Development of a multi-tenant SaaS platform, from backend to frontend',
            'Requirements analysis and technical specification writing',
            'Design and evolution of REST APIs in ASP.NET Core / EF Core on PostgreSQL',
            'Design of a Node.js user management application (Express, Sequelize, PostgreSQL), with PDF generation via Handlebars',
            'Development of Vue.js and TypeScript interfaces',
            'Continuous deployment via Azure DevOps (CI/CD)',
            'Unit and integration tests, end-to-end tests with Cypress',
            'Corrective and evolutionary maintenance of production applications, technical documentation writing',
            'Remote Agile teamwork: rituals, pair programming, customer support',
            'Head of Quadra Diffusion’s local entity in Dakar',
          ],
        },
      },
      frontend: {
        role: {
          fr: 'Développeur Fullstack à dominante front-end',
          en: 'Front-end-focused Fullstack Developer',
        },
        highlights: {
          fr: [
            'Développement des interfaces Vue.js et TypeScript d’une plateforme SaaS multi-tenant',
            'Analyse des besoins et rédaction des spécifications techniques',
            'Intégration des API REST ASP.NET Core côté front',
            'Tests end-to-end avec Cypress, tests unitaires et d’intégration',
            'Déploiement continu via Azure DevOps (CI/CD)',
            'Maintenance corrective et évolutive des applications en production, rédaction de la documentation technique',
            'Travail en équipe Agile à distance : rituels, pair programming, support client',
            'Responsable de la structure locale de Quadra Diffusion à Dakar',
          ],
          en: [
            'Development of Vue.js and TypeScript interfaces for a multi-tenant SaaS platform',
            'Requirements analysis and technical specification writing',
            'Front-end integration of ASP.NET Core REST APIs',
            'End-to-end tests with Cypress, unit and integration tests',
            'Continuous deployment via Azure DevOps (CI/CD)',
            'Corrective and evolutionary maintenance of production applications, technical documentation writing',
            'Remote Agile teamwork: rituals, pair programming, customer support',
            'Head of Quadra Diffusion’s local entity in Dakar',
          ],
        },
      },
      backend: {
        role: {
          fr: 'Développeur Fullstack à dominante backend',
          en: 'Backend-focused Fullstack Developer',
        },
        highlights: {
          fr: [
            'Développement et maintenance au quotidien d’API .NET multi-tenant (ASP.NET Core, EF Core, PostgreSQL)',
            'Analyse des besoins et rédaction des spécifications techniques',
            'Conception et mise en place d’une application Node.js de gestion des utilisateurs : Express, Sequelize, PostgreSQL',
            'Génération de documents PDF côté serveur à partir de templates Handlebars',
            'Déploiement continu des applications via Azure DevOps (CI/CD)',
            'Tests unitaires et d’intégration',
            'Contribution au front-end Vue.js / TypeScript',
            'Maintenance corrective et évolutive des applications en production, rédaction de la documentation technique',
            'Travail en équipe Agile à distance : rituels, pair programming, support client',
            'Responsable de la structure locale de Quadra Diffusion à Dakar',
          ],
          en: [
            'Day-to-day development and maintenance of multi-tenant .NET APIs (ASP.NET Core, EF Core, PostgreSQL)',
            'Requirements analysis and technical specification writing',
            'Design and rollout of a Node.js user management application: Express, Sequelize, PostgreSQL',
            'Server-side PDF generation from Handlebars templates',
            'Continuous deployment via Azure DevOps (CI/CD)',
            'Unit and integration tests',
            'Contributions to the Vue.js / TypeScript front end',
            'Corrective and evolutionary maintenance of production applications, technical documentation writing',
            'Remote Agile teamwork: rituals, pair programming, customer support',
            'Head of Quadra Diffusion’s local entity in Dakar',
          ],
        },
      },
    },
  },
  {
    id: 'dakartech',
    company: 'Collège de Paris Dakartech',
    place: 'Dakar',
    start: '2026-11',
    role: {
      fr: 'Formateur',
      en: 'Instructor',
    },
    summary: {
      fr: 'Cours de versionning avec Git et GitHub (12 h) et cours de JavaScript (24 h).',
      en: 'Version control course with Git and GitHub (12 h) and JavaScript course (24 h).',
    },
    cv: { fullstack: teaching, frontend: teaching, backend: teaching },
  },
  {
    id: 'teamwell',
    company: 'Teamwell',
    cvCompany: {
      fr: 'Teamwell (SaaS RH)',
      en: 'Teamwell (HR SaaS)',
    },
    place: 'Remote',
    start: '2023-12',
    end: '2025-12',
    role: {
      fr: 'Développeur Front-end (freelance)',
      en: 'Front-end Developer (freelance)',
    },
    summary: {
      fr: 'SIRH tout-en-un pour PME : congés, pointage, flotte de véhicules, notes de frais et portail employé. Vue 3 / TypeScript, Vue Query et Directus.',
      en: 'All-in-one HR software for SMBs: leave, time tracking, vehicle fleet, expenses and employee portal. Vue 3 / TypeScript, Vue Query and Directus.',
    },
    cv: {
      fullstack: {
        role: {
          fr: 'Développeur Front-end Vue.js (Freelance)',
          en: 'Vue.js Front-end Developer (Freelance)',
        },
        highlights: {
          fr: [
            'Évolutions d’un SaaS RH en Vue 3, TypeScript et Tailwind',
            'Réorganisation du code par composant, mise en place d’ESLint',
            'Gestion des données serveur avec Vue Query et Directus',
          ],
          en: [
            'Evolutions of an HR SaaS in Vue 3, TypeScript and Tailwind',
            'Component-based code reorganisation, ESLint setup',
            'Server data management with Vue Query and Directus',
          ],
        },
      },
      frontend: {
        role: {
          fr: 'Développeur Front-end Vue.js (Freelance)',
          en: 'Vue.js Front-end Developer (Freelance)',
        },
        highlights: {
          fr: [
            'Développement de nouvelles fonctionnalités en Vue 3, TypeScript et Tailwind',
            'Réorganisation du code par composant pour un code plus lisible et maintenable',
            'Gestion des données serveur (récupération, cache, synchronisation) avec Vue Query',
            'Consommation des données backend via Directus',
            'Mise en place d’ESLint sur l’ensemble de l’application',
          ],
          en: [
            'New features in Vue 3, TypeScript and Tailwind',
            'Component-based reorganisation for more readable, maintainable code',
            'Server data management (fetching, caching, sync) with Vue Query',
            'Backend data consumption via Directus',
            'ESLint rollout across the whole application',
          ],
        },
      },
      backend: {
        role: {
          fr: 'Développeur Fullstack (Freelance)',
          en: 'Fullstack Developer (Freelance)',
        },
        highlights: {
          fr: [
            'Développement backend sur Directus pour un SaaS de gestion des ressources humaines',
            'Intégration côté Vue 3 / TypeScript avec Vue Query (récupération, cache, synchronisation des données)',
            'Mise en place d’ESLint et réorganisation du code par composant',
          ],
          en: [
            'Backend development on Directus for an HR management SaaS',
            'Vue 3 / TypeScript integration with Vue Query (fetching, caching, data sync)',
            'ESLint setup and component-based code reorganisation',
          ],
        },
      },
    },
  },
  {
    id: 'bundlee',
    company: 'Bundlee',
    cvCompany: {
      fr: 'Projet Bundlee',
      en: 'Bundlee project',
    },
    place: 'Dakar',
    start: '2022-02',
    end: '2024-04',
    role: {
      fr: 'Développeur Front-end (prestataire)',
      en: 'Front-end Developer (contractor)',
    },
    summary: {
      fr: 'Fonctionnalités et interfaces avec Quasar, analyse fonctionnelle des besoins, refactorisation, déploiement et tests unitaires.',
      en: 'Features and interfaces with Quasar, functional analysis, refactoring, deployment and unit testing.',
    },
    cv: {
      fullstack: {
        role: {
          fr: 'Développeur Front-end (Prestataire)',
          en: 'Front-end Developer (Contractor)',
        },
        highlights: {
          fr: [
            'Développement de fonctionnalités et d’interfaces avec Quasar',
            'Analyse fonctionnelle des besoins utilisateurs',
            'Refactorisation et correction de bugs front-end',
            'Déploiement et tests unitaires',
          ],
          en: [
            'Feature and interface development with Quasar',
            'Functional analysis of user needs',
            'Front-end refactoring and bug fixing',
            'Deployment and unit testing',
          ],
        },
      },
      frontend: {
        role: {
          fr: 'Développeur Front-end (Prestataire)',
          en: 'Front-end Developer (Contractor)',
        },
        highlights: {
          fr: [
            'Développement de fonctionnalités et d’interfaces avec Quasar',
            'Analyse fonctionnelle des besoins utilisateurs',
            'Refactorisation et correction de bugs front-end',
            'Déploiement et tests unitaires',
          ],
          en: [
            'Feature and interface development with Quasar',
            'Functional analysis of user needs',
            'Front-end refactoring and bug fixing',
            'Deployment and unit testing',
          ],
        },
      },
      backend: {
        role: {
          fr: 'Développeur Front-end (Prestataire)',
          en: 'Front-end Developer (Contractor)',
        },
        highlights: {
          fr: [
            'Développement de fonctionnalités avec Quasar',
            'Analyse fonctionnelle des besoins utilisateurs',
            'Gestion du déploiement et des tests unitaires',
          ],
          en: [
            'Feature development with Quasar',
            'Functional analysis of user needs',
            'Deployment and unit testing',
          ],
        },
      },
    },
  },
  {
    id: 'upwork',
    company: {
      fr: 'Missions freelance (Upwork)',
      en: 'Freelance (Upwork)',
    },
    cvCompany: {
      fr: 'Clients Upwork',
      en: 'Upwork clients',
    },
    place: 'Remote',
    start: '2021-12',
    role: {
      fr: 'Développeur Front-end indépendant',
      en: 'Independent Front-end Developer',
    },
    summary: {
      fr: 'Georepo (PWA Quasar de données géographiques), refonte du site Telsig, applications de transfert d’argent (React) et de gestion pour la santé (Vue, TypeScript).',
      en: 'Georepo (Quasar geodata PWA), Telsig website redesign, a money transfer app (React) and a healthcare management app (Vue, TypeScript).',
    },
    cv: {
      fullstack: {
        role: {
          fr: 'Développeur Front-end (Freelance, en parallèle)',
          en: 'Front-end Developer (Freelance, in parallel)',
        },
        highlights: {
          fr: [
            'Application hybride desktop/mobile Georepo (Quasar)',
            'Front d’une application de transfert d’argent (React) et d’une application de gestion pour le secteur santé (Vue, TypeScript, Tailwind)',
            'Sites Gridsome (Équinox Aventures, QuebecSpectacles), extension Chrome',
          ],
          en: [
            'Georepo hybrid desktop/mobile app (Quasar)',
            'Front end of a money transfer app (React) and of a healthcare management app (Vue, TypeScript, Tailwind)',
            'Gridsome websites (Équinox Aventures, QuebecSpectacles), Chrome extension',
          ],
        },
      },
      frontend: {
        role: {
          fr: 'Développeur Front-end (Freelance, en parallèle)',
          en: 'Front-end Developer (Freelance, in parallel)',
        },
        highlights: {
          fr: [
            'Application hybride desktop/mobile Georepo avec Quasar',
            'Front d’une application de gestion pour le secteur santé (Vue.js, TypeScript, Tailwind)',
            'Front d’une application de transfert d’argent interrégional (React)',
            'Évolutions et corrections sur les sites Gridsome Équinox Aventures et QuebecSpectacles',
            'Création d’une extension Chrome',
          ],
          en: [
            'Georepo hybrid desktop/mobile app with Quasar',
            'Front end of a healthcare management app (Vue.js, TypeScript, Tailwind)',
            'Front end of an inter-regional money transfer app (React)',
            'Updates and fixes on the Gridsome sites Équinox Aventures and QuebecSpectacles',
            'Built a Chrome extension',
          ],
        },
      },
      backend: {
        role: {
          fr: 'Développeur Front-end (Freelance)',
          en: 'Front-end Developer (Freelance)',
        },
        highlights: {
          fr: ['Applications web et hybrides pour plusieurs clients (Vue.js, Quasar, React)'],
          en: ['Web and hybrid apps for several clients (Vue.js, Quasar, React)'],
        },
      },
    },
  },
  {
    id: 'cerco',
    company: 'Institut Cerco',
    place: {
      fr: 'Cotonou, Bénin',
      en: 'Cotonou, Benin',
    },
    start: '2017-10',
    end: '2018-11',
    role: {
      fr: 'Développeur (stage)',
      en: 'Developer (internship)',
    },
    summary: {
      fr: 'Nouvelles fonctionnalités sur la plateforme e-learning Moodle et accompagnement technique des étudiants.',
      en: 'New features on the Moodle e-learning platform and technical support for students.',
    },
    cv: {
      fullstack: {
        role: {
          fr: 'Développeur Front-end (Stage)',
          en: 'Front-end Developer (Internship)',
        },
        highlights: {
          fr: [
            'Ajout de fonctionnalités sur la plateforme e-learning (Moodle)',
            'Accompagnement technique des étudiants',
          ],
          en: [
            'New features on the e-learning platform (Moodle)',
            'Technical support for students',
          ],
        },
      },
      frontend: {
        role: {
          fr: 'Développeur Front-end (Stage)',
          en: 'Front-end Developer (Internship)',
        },
        highlights: {
          fr: ['Ajout de fonctionnalités sur la plateforme e-learning (Moodle)'],
          en: ['New features on the e-learning platform (Moodle)'],
        },
      },
      backend: {
        role: {
          fr: 'Développeur (Stage)',
          en: 'Developer (Internship)',
        },
        highlights: {
          fr: ['Ajout de fonctionnalités sur la plateforme e-learning (Moodle)'],
          en: ['New features on the e-learning platform (Moodle)'],
        },
      },
    },
  },
]

export default experiences
