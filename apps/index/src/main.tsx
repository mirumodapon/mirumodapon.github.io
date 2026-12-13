import { slugMetaName } from '@mirumo/page/config'
import pages from '@mirumo/page/documents'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import pageConfig from '../page.config'
import site from '../site.config'
import { App } from './App'
import { siteBase } from './router'
import './index.css'

const slug = document.querySelector<HTMLMetaElement>(`meta[name="${slugMetaName}"]`)?.content ?? ''
const base = siteBase(window.location.pathname, slug)
const loaded = slug && pages[slug] ? { [slug]: (await pages[slug]()).default } : {}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App
      site={site}
      pageConfig={pageConfig}
      pages={pages}
      base={base}
      route={slug}
      loaded={loaded}
    />
  </StrictMode>,
)
