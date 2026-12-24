import type {
  CvProfile,
  ExperienceId,
  Identity,
  ProfileLink,
  ProjectId,
  ProjectTag,
  StackId,
} from '@/types/content'
import type { Lang } from '@/types/i18n'

/** Valeur unique si elle est la même dans les deux langues, sinon une valeur par langue. */
export type Translatable<T extends string | string[]> = T | Record<Lang, T>

type Text = Translatable<string>
type TextList = Translatable<string[]>

/** Mois au format AAAA-MM. */
export type YearMonth = `${number}-${number}`

export interface IdentitySource extends Omit<
  Identity,
  'role' | 'location' | 'availability' | 'links'
> {
  role: Text
  location: Text
  availability: Text
  links: ProfileLink[]
}

export interface ProjectSource {
  id: ProjectId
  name: string
  subtitle?: Text
  url: string
  tags: ProjectTag[]
  problem: Text
  solution: Text
  stack: TextList
  /** Variante plus développée, pour l'accueil. */
  home?: { subtitle?: Text; problem: Text; solution: Text; stack?: TextList }
}

export interface ExperienceSource {
  id: ExperienceId
  company: Text
  /** Nom affiché dans les CV, s'il diffère. */
  cvCompany?: Text
  place: Text
  start: YearMonth
  /** Absente : expérience en cours. */
  end?: YearMonth
  role: Text
  summary: Text
  cv: Record<CvProfile, { role: Text; highlights: TextList }>
}

export interface EducationSource {
  title: Text
  school: Text
  start: YearMonth
  end: YearMonth
}

export interface CvSource {
  /** Nom et description de la miniature de l'accueil. */
  name: Text
  description: Text
  title: Text
  summary: Text
  skills: { name: Text; items: TextList }[]
  experiences: ExperienceId[]
  /** Points forts du projet personnel, Africa MoMo. */
  project: TextList
  /** Nombre de formations affichées, de la plus récente à la plus ancienne. */
  educationCount: number
}

export interface HomeSource {
  years: string
  pitch: Text
  about: TextList
  stats: { value: Text; label: Text }[]
  stack: { id: StackId; name: Text; items: string[] }[]
  featured: ProjectId
  projects: ProjectId[]
}
