import { describe, expect, it } from 'vitest'
import { hrefOf, routeOf, siteBase } from '../src/router'

describe('siteBase', () => {
  it('is the directory of the home page', () => {
    expect(siteBase('/', '')).toBe('/')
    expect(siteBase('/index.html', '')).toBe('/')
    expect(siteBase('/mirumo.net/', '')).toBe('/mirumo.net/')
    expect(siteBase('/mirumo.net', '')).toBe('/mirumo.net/')
  })

  it('drops the slug of a markdown page', () => {
    expect(siteBase('/about/', 'about')).toBe('/')
    expect(siteBase('/about', 'about')).toBe('/')
    expect(siteBase('/mirumo.net/about/index.html', 'about')).toBe('/mirumo.net/')
    expect(siteBase('/mirumo.net/notes/first/', 'notes/first')).toBe('/mirumo.net/')
  })
})

describe('routeOf', () => {
  it('finds the route under the base', () => {
    expect(routeOf('/mirumo.net/', '/mirumo.net/')).toBe('')
    expect(routeOf('/mirumo.net', '/mirumo.net/')).toBe('')
    expect(routeOf('/mirumo.net/index.html', '/mirumo.net/')).toBe('')
    expect(routeOf('/mirumo.net/about/', '/mirumo.net/')).toBe('about')
    expect(routeOf('/mirumo.net/notes/first/index.html', '/mirumo.net/')).toBe('notes/first')
  })

  it('is undefined outside the site', () => {
    expect(routeOf('/other/', '/mirumo.net/')).toBeUndefined()
  })
})

describe('hrefOf', () => {
  it('builds the URL of a route', () => {
    expect(hrefOf('/mirumo.net/', '')).toBe('/mirumo.net/')
    expect(hrefOf('/', 'about')).toBe('/about/')
  })
})
