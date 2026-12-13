import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MarkdownPage } from '../src/components/MarkdownPage'
import { PageContent } from '../src/components/PageContent'
import { themeStorageKey } from '../src/config'
import { themeStorageKey as preloadKey } from '../src/vite'

const document = {
  title: '關於',
  description: '自我介紹',
  html: '<p>Hi <CtpBadge>NEW</CtpBadge></p>',
}

describe('MarkdownPage', () => {
  it('shows the title, description, theme toggle and content', () => {
    const html = renderToStaticMarkup(<MarkdownPage document={document} />)
    expect(html).toMatch(/<h1[^>]*>關於<\/h1>/)
    expect(html).toContain('自我介紹')
    expect(html).toContain('跟隨系統')
    expect(html).toContain('<div class="page-markdown"><p>Hi <span')
  })

  it('puts the theme toggle in the header, after the heading', () => {
    const html = renderToStaticMarkup(<MarkdownPage document={document} />)
    expect(html).toMatch(
      /自我介紹<\/p><\/div><span[^>]*><button[^>]*aria-label="跟隨系統"[^>]*><i class="ti ti-device-desktop/,
    )
  })
})

describe('PageContent', () => {
  it('replaces the Catppuccin components and keeps extra classes', () => {
    const html = renderToStaticMarkup(<PageContent html={document.html} className="wide" />)
    expect(html).toContain('<div class="page-markdown wide">')
    expect(html).not.toContain('<ctpbadge')
  })
})

describe('theme preload', () => {
  it('reads the same key the page writes', () => {
    expect(preloadKey).toBe(themeStorageKey)
  })
})
