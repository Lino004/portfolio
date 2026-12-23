import affixeIcon from '@/assets/logos/affixe-icon.svg'
import affixeLogo from '@/assets/logos/affixe-logo.svg'
import africamomoIcon from '@/assets/logos/africamomo-icon.webp'
import africamomoLogo from '@/assets/logos/africamomo-logo.webp'
import georepoIcon from '@/assets/logos/georepo-icon.webp'
import georepoLogo from '@/assets/logos/georepo-logo.svg'
import teamwellIcon from '@/assets/logos/teamwell-icon.webp'
import teamwellLogo from '@/assets/logos/teamwell-logo.svg'
import telsigLogo from '@/assets/logos/telsig-logo.webp'
import type { ProjectId } from '@/types/content'
import type { Brand } from '@/types/ui'

/** Logos et couleurs des clients. `size` : dimensions du fichier, pour réserver la place. */
const BRANDS: Record<ProjectId, Brand> = {
  africamomo: {
    logo: { src: africamomoLogo, size: [560, 384] },
    icon: { src: africamomoIcon, size: [96, 56] },
    background: 'radial-gradient(circle at 30% 25%, #3a2c8a 0%, #1b1d58 45%, #10143a 80%)',
    dot: 'rgba(220, 176, 110, 0.9)',
    dark: true,
  },
  affixe: {
    logo: { src: affixeLogo, size: [246, 77] },
    icon: { src: affixeIcon, size: [30, 45] },
    background: '#eef6fd',
    dot: '#3598dc',
  },
  teamwell: {
    logo: { src: teamwellLogo, size: [477, 126] },
    icon: { src: teamwellIcon, size: [96, 96] },
    background: '#f5f1ff',
    dot: '#6a4cff',
  },
  georepo: {
    logo: { src: georepoLogo, size: [156, 32] },
    icon: { src: georepoIcon, size: [96, 96] },
    background: '#fff4e8',
    dot: '#ee8c26',
  },
  telsig: {
    logo: { src: telsigLogo, size: [560, 178] },
    // Pas d'icône seule : le début du logo en tient lieu.
    icon: { src: telsigLogo, size: [560, 178], cover: true },
    background: '#f3f0fa',
    dot: '#8a3a9c',
  },
}

export default BRANDS
