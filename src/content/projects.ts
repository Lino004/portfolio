import type { ProjectSource } from '@/types/content-source'

/** Dans l'ordre d'affichage de la page Projets. */
const projects: ProjectSource[] = [
  {
    id: 'africamomo',
    name: 'Africa MoMo',
    url: 'https://app.africamomo.com',
    tags: ['Fullstack', 'Backend', 'PWA'],
    problem: {
      fr: 'Offrir une expérience mobile fiable pour des services de mobile money, même sur des connexions instables, avec une communication directe via WhatsApp.',
      en: 'Provide a reliable mobile experience for mobile money services, even on unstable connections, with direct WhatsApp communication.',
    },
    solution: {
      fr: 'PWA Vue.js installable, backend Directus avec extensions personnalisées, intégration de l’API WhatsApp, déploiement sur VPS.',
      en: 'Installable Vue.js PWA, Directus backend with custom extensions, WhatsApp API integration, VPS deployment.',
    },
    stack: ['Vue.js', 'PWA', 'Directus', 'WhatsApp API', 'VPS'],
    home: {
      problem: {
        fr: 'Offrir aux utilisateurs une expérience mobile fiable pour leurs services de mobile money, même sur des connexions instables, avec une communication directe via WhatsApp.',
        en: 'Give users a reliable mobile experience for their mobile money services, even on unstable connections, with direct communication through WhatsApp.',
      },
      solution: {
        fr: 'Une PWA Vue.js installable, adossée à un backend Directus enrichi d’extensions personnalisées et intégré à l’API WhatsApp, déployée et maintenue sur VPS.',
        en: 'An installable Vue.js PWA backed by Directus with custom extensions and WhatsApp API integration, deployed and maintained on a VPS.',
      },
      stack: {
        fr: ['Vue.js', 'PWA', 'Directus', 'Extensions custom', 'WhatsApp API', 'VPS'],
        en: ['Vue.js', 'PWA', 'Directus', 'Custom extensions', 'WhatsApp API', 'VPS'],
      },
    },
  },
  {
    id: 'affixe',
    name: 'Affixe',
    subtitle: {
      fr: 'gestion de l’affichage publicitaire',
      en: 'outdoor advertising management',
    },
    url: 'https://www.affixe-logiciel.fr/',
    tags: ['Fullstack', 'Backend', 'SaaS'],
    problem: {
      fr: 'Les sociétés d’affichage géraient parc de panneaux, baux, ventes et logistique dans des outils séparés, sans vision consolidée de leur rentabilité.',
      en: 'Outdoor advertising companies managed billboards, leases, sales and logistics in separate tools, with no consolidated view of profitability.',
    },
    solution: {
      fr: 'SaaS modulaire et personnalisable édité par Quadra Diffusion : aide à la vente, gestion commerciale, patrimoine, baux, logistique, comptabilité et statistiques, avec géomarketing et portails clients et partenaires.',
      en: 'Modular, customisable SaaS published by Quadra Diffusion: sales support, CRM, assets, leases, logistics, accounting and analytics, with geomarketing and client/partner portals.',
    },
    stack: ['Vue 3', 'Quasar', 'ASP.NET Core', 'Node.js', 'PostgreSQL'],
    home: {
      subtitle: {
        fr: 'logiciel de gestion pour l’affichage publicitaire',
        en: 'management software for outdoor advertising',
      },
      problem: {
        fr: 'Les sociétés d’affichage jonglaient entre plusieurs outils pour gérer leur parc de panneaux, leurs baux, leurs ventes et leur logistique, sans vision consolidée de leur activité.',
        en: 'Outdoor advertising companies juggled several tools to manage billboards, leases, sales and logistics, with no consolidated view of their business.',
      },
      solution: {
        fr: 'Contribution au SaaS modulaire Affixe (Quadra Diffusion) : aide à la vente, gestion commerciale, patrimoine, baux, logistique et statistiques, avec géomarketing et portails clients et partenaires.',
        en: 'Contribution to the modular Affixe SaaS (Quadra Diffusion): sales support, CRM, asset and lease management, logistics and analytics, with geomarketing and client/partner portals.',
      },
    },
  },
  {
    id: 'teamwell',
    name: 'Teamwell',
    subtitle: {
      fr: 'SIRH pour PME',
      en: 'HR software for SMBs',
    },
    url: 'https://www.teamwell.co/',
    tags: ['Fullstack', 'Frontend', 'SaaS'],
    problem: {
      fr: 'Les PME dispersent leurs RH entre Excel, Drive et WhatsApp : congés, pointage, notes de frais, véhicules et documents ne sont jamais au même endroit.',
      en: 'SMBs scatter HR across Excel, Drive and WhatsApp: leave, time tracking, expenses, vehicles and documents are never in one place.',
    },
    solution: {
      fr: 'Plateforme RH centralisée : fiches collaborateurs, absences, pointage, flotte de véhicules, matériel, entretiens, rapports RH et application mobile employé.',
      en: 'Centralised HR platform: employee records, absences, time tracking, vehicle fleet, equipment, reviews, HR reports and mobile employee app.',
    },
    stack: ['Vue.js', 'TypeScript', 'Directus', 'Vue Query', 'Azure DevOps'],
    home: {
      subtitle: {
        fr: 'SIRH tout-en-un pour PME',
        en: 'all-in-one HR software for SMBs',
      },
      problem: {
        fr: 'Les PME gèrent leurs RH entre Excel, Drive et WhatsApp : congés, pointage, notes de frais, véhicules et documents sont dispersés.',
        en: 'SMBs run HR across Excel, Drive and WhatsApp: leave, time tracking, expenses, vehicles and documents are scattered.',
      },
      solution: {
        fr: 'Développement de fonctionnalités de la plateforme RH centralisée : gestion du personnel, absences, pointage, flotte de véhicules, rapports RH et portail employé mobile.',
        en: 'Feature development on the centralised HR platform: employee records, absences, time tracking, vehicle fleet, HR reports and mobile employee portal.',
      },
    },
  },
  {
    id: 'georepo',
    name: 'Georepo',
    subtitle: {
      fr: 'PWA de données géographiques',
      en: 'geodata PWA',
    },
    url: 'https://georepo.com/',
    tags: ['Frontend', 'PWA', 'SaaS'],
    problem: {
      fr: 'Héberger des jeux de données géographiques dans des espaces privés, les publier en services web et les mettre à jour à plusieurs, sur mobile comme sur desktop.',
      en: 'Host geospatial datasets in private workspaces, publish them as web services and update them collaboratively, on mobile and desktop.',
    },
    solution: {
      fr: 'Mission freelance sur l’application Georepo, une PWA Vue.js : édition collaborative des couches vectorielles, revue des modifications et intégration aux services OGC (WFS, WMS, GeoJSON).',
      en: 'Freelance work on the Georepo app, a Vue.js PWA: collaborative vector layer editing, change review and integration with OGC services (WFS, WMS, GeoJSON).',
    },
    stack: ['Vue.js', 'PWA', 'PostGIS', 'GeoServer', 'WFS / WMS'],
  },
  {
    id: 'telsig',
    name: 'Telsig',
    subtitle: {
      fr: 'refonte du site',
      en: 'website redesign',
    },
    url: 'https://telsig.net/fr/',
    tags: ['Frontend'],
    problem: {
      fr: 'Telsig accompagne gouvernements et régulateurs (Congo, Côte d’Ivoire, Bénin, Gabon) avec des solutions de supervision télécom, financière et de certification ; son site devait refléter ce positionnement.',
      en: 'Telsig supports governments and regulators (Congo, Ivory Coast, Benin, Gabon) with telecom, financial and certification supervision solutions; its website had to reflect that positioning.',
    },
    solution: {
      fr: 'Refonte complète du site vitrine multilingue : nouvelle structure des solutions, pages responsives et contenus optimisés pour le référencement.',
      en: 'Full redesign of the multilingual corporate website: new solutions structure, responsive pages and SEO-optimised content.',
    },
    stack: {
      fr: ['Refonte UI', 'Multilingue FR / EN', 'Responsive', 'SEO'],
      en: ['UI redesign', 'Multilingual FR / EN', 'Responsive', 'SEO'],
    },
  },
]

export default projects
