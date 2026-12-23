import type { HomeSource } from '@/types/content-source'

const home: HomeSource = {
  years: '8+',
  pitch: {
    fr: 'Je conçois et fais évoluer des SaaS multi-tenant robustes, de l’interface Vue.js à l’API Node.js ou .NET, depuis Dakar, depuis 8 ans.',
    en: 'For 8 years, I’ve been building and scaling robust multi-tenant SaaS products from Dakar, from Vue.js interfaces to Node.js or .NET APIs.',
  },
  about: {
    fr: [
      'Depuis 2018, je travaille à distance avec des équipes produit en France et en Europe. Côté front, je construis des interfaces Vue 3 typées en TypeScript ; côté back, des API Node.js et ASP.NET Core pensées pour le multi-tenant.',
      'J’accorde autant d’importance à la qualité du code qu’à l’autonomie : communication asynchrone claire, documentation, CI/CD et livraisons régulières.',
    ],
    en: [
      'Since 2018 I have worked remotely with product teams across France and Europe. On the front end I build Vue 3 interfaces typed with TypeScript; on the back end, Node.js and ASP.NET Core APIs designed for multi-tenancy.',
      'I care as much about code quality as about autonomy: clear async communication, documentation, CI/CD and frequent releases.',
    ],
  },
  stats: [
    {
      value: {
        fr: '8 ans',
        en: '8 yrs',
      },
      label: {
        fr: 'd’expérience fullstack',
        en: 'of fullstack experience',
      },
    },
    {
      value: 'SaaS',
      label: {
        fr: 'multi-tenant en production',
        en: 'multi-tenant in production',
      },
    },
    {
      value: 'UTC+0',
      label: {
        fr: 'Dakar, aligné sur les horaires européens',
        en: 'Dakar, aligned with European hours',
      },
    },
  ],
  stack: [
    {
      id: 'frontend',
      name: 'Frontend',
      items: ['Vue 3', 'TypeScript', 'Nuxt', 'Quasar', 'React'],
    },
    {
      id: 'backend',
      name: 'Backend',
      items: ['Node.js', 'Express', 'Directus', 'ASP.NET Core'],
    },
    {
      id: 'data',
      name: {
        fr: 'Données',
        en: 'Data',
      },
      items: ['PostgreSQL', 'Sequelize', 'EF Core'],
    },
    {
      id: 'devops',
      name: 'DevOps',
      items: ['Docker', 'CI/CD GitLab', 'Azure DevOps', 'VPS', 'Caddy'],
    },
  ],
  featured: 'africamomo',
  projects: ['affixe', 'teamwell'],
}

export default home
