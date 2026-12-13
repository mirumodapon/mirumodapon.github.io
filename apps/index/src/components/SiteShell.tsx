import { CtpThemeToggle, type CtpThemeLabels } from '@mirumo/catppuccin-ui'
import { useThemeMode } from '@mirumo/feat-ui'
import type { MouseEventHandler, ReactNode } from 'react'
import { themeStorageKey } from '../config'

export type SiteShellProps = {
  wordmark: string
  homeHref: string
  footer: ReactNode
  themeLabels?: CtpThemeLabels
  onClick?: MouseEventHandler<HTMLDivElement>
  children: ReactNode
}

export function SiteShell({
  wordmark,
  homeHref,
  footer,
  themeLabels,
  onClick,
  children,
}: SiteShellProps) {
  const [theme, setTheme] = useThemeMode(themeStorageKey)
  return (
    // Link clicks bubble up here, so in-site links can be routed without a reload.
    <div
      onClick={onClick}
      className="ctp:relative ctp:min-h-dvh ctp:overflow-hidden ctp:bg-base ctp:font-sans ctp:text-text ctp:antialiased ctp:selection:bg-mauve/30"
    >
      <div
        aria-hidden
        className="ctp:pointer-events-none ctp:absolute ctp:inset-x-0 ctp:-top-40 ctp:mx-auto ctp:h-96 ctp:max-w-3xl ctp:rounded-full ctp:bg-linear-to-r ctp:from-mauve/25 ctp:via-pink/20 ctp:to-blue/25 ctp:blur-3xl"
      />

      <div className="ctp:relative ctp:mx-auto ctp:flex ctp:min-h-dvh ctp:max-w-5xl ctp:flex-col ctp:px-4 ctp:sm:px-6">
        <header className="ctp:flex ctp:items-center ctp:justify-between ctp:py-6">
          <a
            href={homeHref}
            className="ctp:text-sm ctp:font-bold ctp:tracking-[0.2em] ctp:text-subtext1 ctp:transition ctp:hover:text-mauve"
          >
            {wordmark}
          </a>
          <CtpThemeToggle
            mode={theme}
            onChange={setTheme}
            labels={themeLabels}
            iconOnly
            tooltipSide="bottom"
          />
        </header>

        <main className="ctp:flex-1 ctp:pb-16">{children}</main>

        <footer className="ctp:border-t ctp:border-surface0 ctp:py-6 ctp:text-sm ctp:text-overlay1">
          {footer}
        </footer>
      </div>
    </div>
  )
}
