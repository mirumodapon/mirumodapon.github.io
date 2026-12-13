import type { CtpThemeLabels } from '@mirumo/catppuccin-ui'
import type { MarkdownComponents } from '@mirumo/markdown/react'

export type PageLabels = { theme?: Partial<CtpThemeLabels> }

export type PageMetaTags = Record<string, string | string[] | null>

export type PageConfig = {
  lang?: string
  meta?: PageMetaTags
  labels?: PageLabels
  components?: MarkdownComponents
}

export const defaultThemeLabels: CtpThemeLabels = {
  system: '跟隨系統',
  light: 'Latte',
  dark: 'Mocha',
}

export const themeStorageKey = 'page:theme'

/** `<meta name>` that tells an app entry which page's HTML it was loaded from. */
export const slugMetaName = 'page-slug'

export function definePage(config: PageConfig): PageConfig {
  return config
}
