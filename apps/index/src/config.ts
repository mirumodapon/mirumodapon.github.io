import type { CtpAccent } from '@mirumo/catppuccin-ui'

export type SiteLink = {
  name: string
  url: string
  icon: string
}

export type SiteSection = SiteLink & {
  description: string
  accent: CtpAccent
}

export type SiteConfig = {
  wordmark: string
  avatar: { src: string; alt: string }
  greeting: string
  name: string
  intro: string
  location?: string
  actions: { primary: SiteLink; secondary?: SiteLink }
  socials: SiteLink[]
  sectionsTitle: string
  sections: SiteSection[]
  moreTitle: string
  more: SiteLink[]
  footer: string
}

export { themeStorageKey } from '@mirumo/page/config'

export const defineSite = (config: SiteConfig) => config
