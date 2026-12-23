import type { IdentitySource } from '@/types/content-source'

const identity: IdentitySource = {
  name: 'Mouhayad',
  fullName: 'Mouhayad I. HOUNKANRIN AYINLA',
  role: {
    fr: 'Développeur Fullstack Senior',
    en: 'Senior Fullstack Developer',
  },
  techs: 'Vue.js · Node.js · .NET',
  location: {
    fr: 'Dakar, Sénégal',
    en: 'Dakar, Senegal',
  },
  availability: {
    fr: 'Disponible · CDI / CDD',
    en: 'Available · permanent or fixed-term',
  },
  email: 'lino004@mhyad.com',
  website: 'https://mhyad.com',
  links: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'lino004',
      url: 'https://www.linkedin.com/in/lino004',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'lino004',
      url: 'https://github.com/lino004',
    },
    {
      id: 'gitlab',
      label: 'GitLab',
      handle: 'lino004',
      url: 'https://gitlab.com/lino004',
    },
  ],
}

export default identity
