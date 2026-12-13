/** Where the site lives, e.g. `/` or `/mirumo.net/`, from the page the app was loaded on. */
export function siteBase(pathname: string, slug: string): string {
  const dir = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  const suffix = slug ? `${slug}/` : ''
  return suffix && dir.endsWith(`/${suffix}`) ? dir.slice(0, -suffix.length) : dir
}

/** The route of a pathname under `base`, or undefined when it is outside the site. */
export function routeOf(pathname: string, base: string): string | undefined {
  const path = pathname.replace(/index\.html$/, '')
  if (`${path}/`.replace(/\/\/$/, '/') === base) return ''
  if (!path.startsWith(base)) return undefined
  return path.slice(base.length).replace(/\/$/, '')
}

export const hrefOf = (base: string, route: string) => `${base}${route ? `${route}/` : ''}`

type LinkClick = Pick<
  MouseEvent,
  'defaultPrevented' | 'button' | 'metaKey' | 'ctrlKey' | 'shiftKey' | 'altKey' | 'target'
>

/** The URL an ordinary left click on an in-site link would open, or undefined. */
export function linkUrl(event: LinkClick, origin: string): URL | undefined {
  if (event.defaultPrevented || event.button !== 0) return undefined
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return undefined
  const target = event.target as Element | null
  const anchor = target?.closest?.('a')
  if (!anchor || anchor.hasAttribute('download')) return undefined
  if (anchor.target && anchor.target !== '_self') return undefined
  const url = new URL(anchor.href)
  return url.origin === origin ? url : undefined
}
