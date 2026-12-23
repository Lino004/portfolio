import type { InjectionKey } from 'vue'
import type { Lang } from '@/types/i18n'

export const CV_PROFILES = ['fullstack', 'frontend', 'backend'] as const
export type CvProfile = (typeof CV_PROFILES)[number]

/** Dans l'ordre des filtres de la page Projets. */
export const PROJECT_TAGS = ['Fullstack', 'Frontend', 'Backend', 'PWA', 'SaaS'] as const
export type ProjectTag = (typeof PROJECT_TAGS)[number]

export type LinkId = 'linkedin' | 'github' | 'gitlab'
export interface ProfileLink {
  id: LinkId
  label: string
  handle: string
  url: string
}

export interface Identity {
  name: string
  fullName: string
  role: string
  techs: string
  location: string
  availability: string
  email: string
  website: string
  links: ProfileLink[]
}

export type ProjectId = 'africamomo' | 'affixe' | 'teamwell' | 'georepo' | 'telsig'
export interface Project {
  id: ProjectId
  name: string
  /** Nom suivi du sous-titre, s'il y en a un. */
  title: string
  url: string
  tags: ProjectTag[]
  problem: string
  solution: string
  stack: string[]
}

export type StackId = 'frontend' | 'backend' | 'data' | 'devops'
export interface StackGroup {
  id: StackId
  name: string
  items: string[]
}

export interface Stat {
  value: string
  label: string
}

export type ExperienceId = 'quadra' | 'dakartech' | 'teamwell' | 'bundlee' | 'upwork' | 'cerco'
export interface Experience {
  id: ExperienceId
  company: string
  role: string
  /** Période en années : « 2018 - 2026 ». */
  period: string
  current: boolean
  summary: string
}

/** Communs à toutes les pages. */
export interface SiteContent {
  year: number
}

export interface HomeContent {
  identity: Identity
  /** Années d'expérience, pour le badge : « 8+ ». */
  years: string
  pitch: string
  about: string[]
  stats: Stat[]
  stack: StackGroup[]
  featuredProject: Project
  projects: Project[]
  experiences: Experience[]
  cvs: { profile: CvProfile; name: string; description: string }[]
}

export interface ProjectsContent {
  projects: Project[]
}

export interface CvExperience {
  id: ExperienceId
  role: string
  company: string
  place: string
  /** Période en mois : « déc. 2018 – déc. 2026 ». */
  period: string
  highlights: string[]
}

export interface CvContent {
  profile: CvProfile
  identity: Identity
  title: string
  summary: string
  skills: { name: string; items: string[] }[]
  experiences: CvExperience[]
  project: { name: string; url: string; highlights: string[] }
  education: { title: string; school: string; period: string }[]
  languages: { name: string; level: string }[]
  interests: string
  updated: string
}

/** Carrés noirs d'un QR code, en un tracé SVG de `size` unités de côté. */
export interface QrCode {
  size: number
  path: string
}

export interface CardContent {
  identity: Identity
  /** Contient la vCard. */
  qr: QrCode
}

/** Lue en direct par le serveur, en HTTP par le navigateur. */
export interface ContentApi {
  getSite(): Promise<SiteContent>
  getHome(lang: Lang): Promise<HomeContent>
  getProjects(lang: Lang): Promise<ProjectsContent>
  getCv(lang: Lang, profile: CvProfile): Promise<CvContent>
  getCard(lang: Lang): Promise<CardContent>
}

export const CONTENT_API_KEY: InjectionKey<ContentApi> = Symbol('content-api')
