import type { ThemeMode } from '@mirumo/feat-ui'
import { clsx } from 'clsx'
import { CtpIcon } from './CtpIcon'
import { tooltipClass, tooltipSides, type CtpTooltipSide } from './CtpIconButton'

export type CtpThemeLabels = Record<ThemeMode, string>

export const ctpThemeLabels: CtpThemeLabels = {
  system: '跟隨系統',
  light: 'Latte',
  dark: 'Mocha',
}

const options: readonly { mode: ThemeMode; icon: string }[] = [
  { mode: 'light', icon: 'sun' },
  { mode: 'dark', icon: 'moon' },
  { mode: 'system', icon: 'device-desktop' },
]

export type CtpThemeToggleProps = {
  mode: ThemeMode
  onChange: (mode: ThemeMode) => void
  labels?: CtpThemeLabels
  /** Accessible name of the whole switch. */
  label?: string
  tooltipSide?: CtpTooltipSide
}

/** One icon button per theme: the current one is highlighted, a click picks another. */
export function CtpThemeToggle({
  mode,
  onChange,
  labels = ctpThemeLabels,
  label = '主題',
  tooltipSide = 'top',
}: CtpThemeToggleProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="ctp:inline-flex ctp:items-center ctp:gap-0.5 ctp:rounded-lg ctp:border ctp:border-surface1 ctp:p-0.5"
    >
      {options.map((option) => {
        const active = option.mode === mode
        return (
          <span key={option.mode} className="ctp:group ctp:relative ctp:inline-flex">
            <button
              type="button"
              aria-label={labels[option.mode]}
              aria-pressed={active}
              onClick={() => onChange(option.mode)}
              className={clsx(
                'ctp:grid ctp:size-7 ctp:cursor-pointer ctp:place-items-center ctp:rounded-md ctp:transition',
                active
                  ? 'ctp:bg-surface0 ctp:text-mauve'
                  : 'ctp:text-overlay1 ctp:hover:bg-surface0/50 ctp:hover:text-text',
              )}
            >
              <CtpIcon name={option.icon} className="ctp:text-[1rem]" />
            </button>
            <span aria-hidden className={clsx(tooltipClass, tooltipSides[tooltipSide])}>
              {labels[option.mode]}
            </span>
          </span>
        )
      })}
    </div>
  )
}
