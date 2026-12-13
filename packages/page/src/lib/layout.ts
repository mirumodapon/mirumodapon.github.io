export const layout = {
  shell:
    'ctp:min-h-dvh ctp:bg-base ctp:font-sans ctp:text-text ctp:antialiased ctp:selection:bg-mauve/30',
  main: 'ctp:mx-auto ctp:flex ctp:max-w-3xl ctp:flex-col ctp:gap-8 ctp:px-4 ctp:pt-10 ctp:pb-24 ctp:sm:px-6',
  header:
    'ctp:flex ctp:flex-wrap ctp:items-start ctp:justify-between ctp:gap-4 ctp:border-b ctp:border-surface0 ctp:pb-6',
  heading: 'ctp:flex ctp:min-w-0 ctp:flex-col ctp:gap-2',
  title: 'ctp:text-3xl ctp:font-bold ctp:text-text',
  description: 'ctp:text-subtext0',
  content: 'page-markdown',
} as const
