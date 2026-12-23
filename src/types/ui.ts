import type { InjectionKey, Ref } from 'vue'

export type IconName =
  'sun' | 'moon' | 'menu' | 'close' | 'mail' | 'linkedin' | 'github' | 'gitlab' | 'globe'

export type ButtonVariant = 'primary' | 'outline' | 'inverse'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type ChipVariant = 'tag' | 'accent' | 'success' | 'on-accent'

export type Theme = 'light' | 'dark'

export interface BrandImage {
  src: string
  size: [width: number, height: number]
  /** Recadre au lieu d'ajuster. */
  cover?: boolean
}
export interface Brand {
  logo: BrandImage
  icon: BrandImage
  background: string
  dot: string
  dark?: boolean
}

export interface Toast {
  id: number
  message: string
}
/** Message affiché en bas de l'écran, un seul à la fois. */
export const TOAST_KEY: InjectionKey<Ref<Toast | undefined>> = Symbol('toast')
