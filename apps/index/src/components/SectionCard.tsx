import { CtpIcon } from '@mirumo/catppuccin-ui'
import type { CSSProperties } from 'react'
import type { SiteSection } from '../config'
import { isExternal, linkTarget } from '../lib'

export function SectionCard({ section }: { section: SiteSection }) {
  const { name, url, icon, description, accent } = section
  return (
    <li
      className="ctp:group ctp:relative ctp:flex ctp:flex-col ctp:gap-4 ctp:overflow-hidden ctp:rounded-2xl ctp:border ctp:border-surface0 ctp:bg-mantle ctp:p-5 ctp:transition ctp:focus-within:border-(--accent) ctp:hover:-translate-y-0.5 ctp:hover:border-(--accent)/60 ctp:hover:bg-surface0/40"
      style={{ '--accent': `var(--ctp-color-${accent})` } as CSSProperties}
    >
      <span
        aria-hidden
        className="ctp:pointer-events-none ctp:absolute ctp:-top-10 ctp:-right-10 ctp:size-32 ctp:rounded-full ctp:bg-(--accent)/10 ctp:blur-2xl ctp:transition ctp:group-hover:bg-(--accent)/20"
      />
      <div className="ctp:flex ctp:items-center ctp:justify-between">
        <span className="ctp:grid ctp:size-11 ctp:place-items-center ctp:rounded-xl ctp:bg-(--accent)/15 ctp:text-2xl ctp:text-(--accent)">
          <CtpIcon name={icon} />
        </span>
        <CtpIcon
          name={isExternal(url) ? 'arrow-up-right' : 'arrow-right'}
          className="ctp:text-lg ctp:text-overlay1 ctp:transition ctp:group-hover:translate-x-0.5 ctp:group-hover:text-(--accent)"
        />
      </div>
      <div>
        <a
          href={url}
          {...linkTarget(url)}
          className="ctp:text-lg ctp:font-bold ctp:text-text ctp:outline-none ctp:after:absolute ctp:after:inset-0 ctp:after:rounded-2xl"
        >
          {name}
        </a>
        <p className="ctp:mt-1 ctp:text-sm ctp:text-subtext0">{description}</p>
      </div>
    </li>
  )
}
