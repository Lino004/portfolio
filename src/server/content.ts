import { cvs, education, interests, languages, updated } from '@/content/cv'
import experiences from '@/content/experiences'
import home from '@/content/home'
import identitySource from '@/content/identity'
import projects from '@/content/projects'
import { frenchSpacing, monthPeriod, yearPeriod } from '@/server/format'
import createQrCode from '@/server/qr-code'
import { createShortVCard } from '@/server/vcard'
import {
  CV_PROFILES,
  type ContentApi,
  type CvExperience,
  type CvProfile,
  type Experience,
  type Identity,
  type Project,
} from '@/types/content'
import type { ExperienceSource, ProjectSource, Translatable } from '@/types/content-source'
import type { Lang } from '@/types/i18n'

interface IOptions {
  now?: () => Date
}

const pick = <T extends string | string[]>(value: Translatable<T>, lang: Lang): T =>
  typeof value === 'string' || Array.isArray(value)
    ? (value as T)
    : (value as Record<Lang, T>)[lang]

const findById = <T extends { id: string }>(items: T[], id: T['id']): T => {
  const item = items.find((candidate) => candidate.id === id)
  if (!item) throw new Error(`Contenu inconnu : ${id}`)
  return item
}

const toIdentity = (lang: Lang): Identity => ({
  ...identitySource,
  role: pick(identitySource.role, lang),
  location: pick(identitySource.location, lang),
  availability: pick(identitySource.availability, lang),
})

const toProject = (
  { id, name, url, tags, ...texts }: ProjectSource,
  lang: Lang,
  variant?: 'home',
): Project => {
  const { subtitle, problem, solution, stack } = { ...texts, ...(variant && texts.home) }
  return {
    id,
    name,
    title: subtitle ? `${name} - ${pick(subtitle, lang)}` : name,
    url,
    tags,
    problem: pick(problem, lang),
    solution: pick(solution, lang),
    stack: pick(stack, lang),
  }
}

const toExperience = (source: ExperienceSource, lang: Lang): Experience => ({
  id: source.id,
  company: pick(source.company, lang),
  role: pick(source.role, lang),
  period: yearPeriod(source, lang),
  current: !source.end,
  summary: pick(source.summary, lang),
})

const toCvExperience = (
  source: ExperienceSource,
  lang: Lang,
  profile: CvProfile,
): CvExperience => ({
  id: source.id,
  role: pick(source.cv[profile].role, lang),
  company: pick(source.cvCompany ?? source.company, lang),
  place: pick(source.place, lang),
  period: monthPeriod(source, lang),
  highlights: pick(source.cv[profile].highlights, lang),
})

/** Contenu lu dans src/content/. Un back-office pourra fournir la même interface. */
const createContentApi = ({ now = () => new Date() }: IOptions = {}): ContentApi => {
  const localize = <T>(content: T, lang: Lang): T =>
    lang === 'fr' ? frenchSpacing(content) : content

  return {
    getSite: async () => ({ year: now().getUTCFullYear() }),

    getHome: async (lang) =>
      localize(
        {
          identity: toIdentity(lang),
          years: home.years,
          pitch: pick(home.pitch, lang),
          about: pick(home.about, lang),
          stats: home.stats.map(({ value, label }) => ({
            value: pick(value, lang),
            label: pick(label, lang),
          })),
          stack: home.stack.map(({ id, name, items }) => ({ id, name: pick(name, lang), items })),
          featuredProject: toProject(findById(projects, home.featured), lang, 'home'),
          projects: home.projects.map((id) => toProject(findById(projects, id), lang, 'home')),
          experiences: experiences.map((source) => toExperience(source, lang)),
          cvs: CV_PROFILES.map((profile) => ({
            profile,
            name: pick(cvs[profile].name, lang),
            description: pick(cvs[profile].description, lang),
          })),
        },
        lang,
      ),

    getProjects: async (lang) =>
      localize({ projects: projects.map((source) => toProject(source, lang)) }, lang),

    getCv: async (lang, profile) => {
      const cv = cvs[profile]
      const { name, url } = findById(projects, 'africamomo')

      return localize(
        {
          profile,
          identity: toIdentity(lang),
          title: pick(cv.title, lang),
          summary: pick(cv.summary, lang),
          skills: cv.skills.map((group) => ({
            name: pick(group.name, lang),
            items: pick(group.items, lang),
          })),
          experiences: cv.experiences.map((id) =>
            toCvExperience(findById(experiences, id), lang, profile),
          ),
          project: { name, url, highlights: pick(cv.project, lang) },
          education: education.slice(0, cv.educationCount).map((source) => ({
            title: pick(source.title, lang),
            school: pick(source.school, lang),
            period: monthPeriod(source, lang),
          })),
          languages: languages.map((language) => ({
            name: pick(language.name, lang),
            level: pick(language.level, lang),
          })),
          interests: pick(interests, lang),
          updated: pick(updated, lang),
        },
        lang,
      )
    },

    getCard: async (lang) => {
      const identity = toIdentity(lang)
      return localize({ identity, qr: createQrCode(createShortVCard(identity)) }, lang)
    },
  }
}

export default createContentApi
