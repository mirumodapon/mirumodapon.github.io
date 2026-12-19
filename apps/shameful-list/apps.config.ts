import { defineExplore } from '@mirumo/explore'

export default defineExplore({
  title: 'Shameful',
  subtitle: '不太好意思拿出來的東西',
  documentTitle: 'SHAMEFUL · MIRUMO.NET',
  labels: { searchLabel: '搜尋', empty: '找不到符合的項目' },
  apps: [
    {
      name: 'StoryLang',
      url: 'https://story.mirumo.net/',
      icon: 'book',
      description: '用故事書學語言：故事中的部分詞彙換成要學的語言',
      tags: ['Vibe', 'Language'],
    },
    {
      name: 'Social',
      url: 'https://social.mirumo.net/',
      icon: 'message-circle',
      description: '社群動態風格的個人短文網站',
      tags: ['Vibe', 'Blog'],
    },
  ],
})
