export const isExternal = (url: string) => /^(https?:)?\/\//.test(url)

export const linkTarget = (url: string) =>
  isExternal(url) ? { target: '_blank', rel: 'noreferrer' } : {}
