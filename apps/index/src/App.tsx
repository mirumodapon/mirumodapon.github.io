import { defaultThemeLabels, resolvePage, type PageConfig, type PageDocument } from '@mirumo/page'
import { useCallback, useEffect, useState, type MouseEvent } from 'react'
import { HomeView } from './components/HomeView'
import { PageView } from './components/PageView'
import { SiteShell } from './components/SiteShell'
import type { SiteConfig } from './config'
import { hrefOf, linkUrl, routeOf } from './router'

export type PageLoaders = Record<string, () => Promise<{ default: PageDocument }>>

export type AppProps = {
  site: SiteConfig
  pageConfig: PageConfig
  pages: PageLoaders
  base: string
  route: string
  /** Documents already loaded, by route, so the first render needs no wait. */
  loaded?: Record<string, PageDocument>
}

type View = { route: string; document?: PageDocument }

export function App({ site, pageConfig, pages, base, route, loaded = {} }: AppProps) {
  const [cache] = useState(() => new Map(Object.entries(loaded)))
  const [view, setView] = useState<View>({ route, document: cache.get(route) })

  const load = useCallback(
    async (next: string): Promise<View | undefined> => {
      if (next === '') return { route: '' }
      const loader = pages[next]
      if (!loader) return undefined
      let document = cache.get(next)
      if (!document) {
        document = (await loader()).default
        cache.set(next, document)
      }
      return { route: next, document }
    },
    [cache, pages],
  )

  useEffect(() => {
    const onPopState = async () => {
      const next = routeOf(window.location.pathname, base)
      const target = next === undefined ? undefined : await load(next)
      if (target) setView(target)
      else window.location.reload()
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [base, load])

  useEffect(() => {
    if (!view.document) {
      document.title = site.wordmark
      return
    }
    const resolved = resolvePage(pageConfig, view.document)
    document.title = resolved.documentTitle
    document.documentElement.lang = resolved.lang
  }, [view, pageConfig, site.wordmark])

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    const url = linkUrl(event.nativeEvent, window.location.origin)
    if (!url) return
    const next = routeOf(url.pathname, base)
    if (next === undefined || (next !== '' && !pages[next])) return
    if (next === view.route && url.hash) return
    event.preventDefault()
    void load(next).then((target) => {
      if (!target) return
      window.history.pushState(null, '', `${hrefOf(base, next)}${url.search}${url.hash}`)
      setView(target)
      if (!url.hash) window.scrollTo(0, 0)
    })
  }

  const themeLabels = { ...defaultThemeLabels, ...pageConfig.labels?.theme }

  return (
    <SiteShell
      wordmark={site.wordmark}
      homeHref={hrefOf(base, '')}
      footer={site.footer}
      themeLabels={themeLabels}
      onClick={onClick}
    >
      {view.document ? (
        <PageView document={view.document} config={pageConfig} />
      ) : (
        <HomeView site={site} />
      )}
    </SiteShell>
  )
}
