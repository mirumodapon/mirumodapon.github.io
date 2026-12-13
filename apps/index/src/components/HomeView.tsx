import { CtpIcon } from '@mirumo/catppuccin-ui'
import { clsx } from 'clsx'
import type { SiteConfig, SiteLink } from '../config'
import { linkTarget } from '../lib'
import { SectionCard } from './SectionCard'

function ActionLink({ link, primary }: { link: SiteLink; primary?: boolean }) {
  return (
    <a
      href={link.url}
      {...linkTarget(link.url)}
      className={clsx(
        'ctp:inline-flex ctp:items-center ctp:gap-2 ctp:rounded-xl ctp:px-4 ctp:py-2 ctp:text-sm ctp:font-bold ctp:transition',
        primary
          ? 'ctp:bg-mauve ctp:text-base ctp:hover:bg-mauve/85'
          : 'ctp:border ctp:border-surface1 ctp:text-subtext1 ctp:hover:border-mauve ctp:hover:text-text',
      )}
    >
      <CtpIcon name={link.icon} />
      {link.name}
    </a>
  )
}

export function HomeView({ site }: { site: SiteConfig }) {
  return (
    <div className="ctp:flex ctp:flex-col ctp:gap-16 ctp:pt-10 ctp:sm:pt-16">
      <section className="ctp:flex ctp:flex-col ctp:items-start ctp:gap-6">
        <span className="ctp:size-28 ctp:overflow-hidden ctp:rounded-3xl ctp:bg-linear-to-br ctp:from-mauve/20 ctp:to-pink/20 ctp:shadow-lg ctp:ring-1 ctp:shadow-mauve/15 ctp:ring-surface0">
          <img
            src={site.avatar.src}
            alt={site.avatar.alt}
            width={500}
            height={500}
            className="ctp:size-full ctp:scale-125 ctp:object-cover"
          />
        </span>
        <div className="ctp:flex ctp:flex-col ctp:gap-3">
          <h1 className="ctp:text-4xl ctp:font-bold ctp:tracking-tight ctp:sm:text-5xl">
            {site.greeting}
          </h1>
          <p className="ctp:flex ctp:flex-wrap ctp:items-center ctp:gap-x-3 ctp:gap-y-1 ctp:text-subtext1">
            <span className="ctp:font-bold">{site.name}</span>
            {site.location && (
              <span className="ctp:inline-flex ctp:items-center ctp:gap-1 ctp:text-sm ctp:text-overlay2">
                <CtpIcon name="map-pin" />
                {site.location}
              </span>
            )}
          </p>
          <p className="ctp:max-w-2xl ctp:leading-relaxed ctp:text-subtext0">{site.intro}</p>
        </div>
        <div className="ctp:flex ctp:flex-wrap ctp:items-center ctp:gap-3">
          <ActionLink link={site.actions.primary} primary />
          {site.actions.secondary && <ActionLink link={site.actions.secondary} />}
          <ul className="ctp:flex ctp:items-center ctp:gap-1 ctp:sm:ml-2">
            {site.socials.map((social) => (
              <li key={social.url}>
                <a
                  href={social.url}
                  {...linkTarget(social.url)}
                  aria-label={social.name}
                  title={social.name}
                  className="ctp:grid ctp:size-9 ctp:place-items-center ctp:rounded-lg ctp:text-xl ctp:text-overlay2 ctp:transition ctp:hover:bg-surface0 ctp:hover:text-mauve"
                >
                  <CtpIcon name={social.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ctp:flex ctp:flex-col ctp:gap-5" aria-labelledby="sections-title">
        <h2 id="sections-title" className="ctp:text-lg ctp:font-bold">
          {site.sectionsTitle}
        </h2>
        <ul className="ctp:grid ctp:grid-cols-1 ctp:gap-4 ctp:sm:grid-cols-2 ctp:lg:grid-cols-3">
          {site.sections.map((section) => (
            <SectionCard key={section.url} section={section} />
          ))}
        </ul>
      </section>

      {site.more.length > 0 && (
        <section className="ctp:flex ctp:flex-col ctp:gap-3" aria-labelledby="more-title">
          <h2 id="more-title" className="ctp:text-sm ctp:font-bold ctp:text-subtext0">
            {site.moreTitle}
          </h2>
          <ul className="ctp:flex ctp:flex-wrap ctp:gap-2">
            {site.more.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  {...linkTarget(link.url)}
                  className="ctp:inline-flex ctp:items-center ctp:gap-1.5 ctp:rounded-full ctp:border ctp:border-surface1 ctp:px-3 ctp:py-1 ctp:text-sm ctp:text-subtext1 ctp:transition ctp:hover:border-lavender ctp:hover:text-text"
                >
                  <CtpIcon name={link.icon} />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
