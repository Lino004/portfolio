import type { CvProfile } from '@/types/content'
import type { Translatable } from '@/types/content-source'

type Text = Translatable<string>

/** Affichées par les moteurs de recherche et les aperçus de partage : 155 caractères au plus. */
const descriptions: Record<'home' | 'projects' | 'card', Text> & { cv: Record<CvProfile, Text> } = {
  home: {
    fr: 'Développeur fullstack senior à Dakar, 8 ans d’expérience. SaaS multi-tenant, de Vue.js à Node.js et .NET. Disponible à distance, en CDI ou CDD.',
    en: 'Senior fullstack developer in Dakar with 8 years of experience. Multi-tenant SaaS, from Vue.js to Node.js and .NET. Available for remote roles.',
  },
  projects: {
    fr: 'Africa MoMo, Affixe, Teamwell, Georepo et Telsig : pour chaque projet, le problème à résoudre, la solution livrée et la stack utilisée.',
    en: 'Africa MoMo, Affixe, Teamwell, Georepo and Telsig: for each project, the problem to solve, the solution delivered and the stack used.',
  },
  cv: {
    fullstack: {
      fr: 'CV de Mouhayad, développeur fullstack senior : ASP.NET Core, Vue.js, TypeScript, PostgreSQL et Docker. À lire en ligne ou à télécharger en PDF.',
      en: 'Resume of Mouhayad, senior fullstack developer: ASP.NET Core, Vue.js, TypeScript, PostgreSQL and Docker. Read it online or download the PDF.',
    },
    frontend: {
      fr: 'CV de Mouhayad, développeur front-end senior : Vue 3, TypeScript, Nuxt, Quasar et tests Cypress. À lire en ligne ou à télécharger en PDF.',
      en: 'Resume of Mouhayad, senior front-end developer: Vue 3, TypeScript, Nuxt, Quasar and Cypress tests. Read it online or download the PDF.',
    },
    backend: {
      fr: 'CV de Mouhayad, développeur backend senior : Node.js, Express, Directus, ASP.NET Core et PostgreSQL. À lire en ligne ou à télécharger en PDF.',
      en: 'Resume of Mouhayad, senior backend developer: Node.js, Express, Directus, ASP.NET Core and PostgreSQL. Read it online or download the PDF.',
    },
  },
  card: {
    fr: 'Les coordonnées de Mouhayad, développeur fullstack senior à Dakar : email, LinkedIn, GitHub, GitLab, et un QR code à scanner ou une vCard.',
    en: 'Contact details of Mouhayad, senior fullstack developer in Dakar: email, LinkedIn, GitHub, GitLab, plus a QR code to scan or a vCard.',
  },
}

export default descriptions
