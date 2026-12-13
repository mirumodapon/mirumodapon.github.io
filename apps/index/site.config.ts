import avatar from './src/assets/avatar.png'
import { defineSite } from './src/config'

export default defineSite({
  wordmark: 'MIRUMO.NET',
  avatar: { src: avatar, alt: '咪路的頭貼' },
  greeting: '嗨，我是咪路',
  name: '林冠渝 · Mirumo',
  intro:
    '喜歡全端開發的工程師，平常寫 Web 與行動應用，也在 COSCUP、SITCON、g0v 等社群當志工。這裡放著我做過的專案、順手的小工具，還有我喜歡的東西。',
  location: 'Taiwan',
  actions: {
    primary: { name: '關於我', url: './about/', icon: 'user-circle' },
    secondary: { name: '看看專案', url: './projects/', icon: 'folder' },
  },
  socials: [
    { name: 'GitHub', url: 'https://github.com/mirumodapon', icon: 'brand-github' },
    { name: 'Instagram', url: 'https://www.instagram.com/mirumo_0915', icon: 'brand-instagram' },
    { name: 'Telegram', url: 'https://t.me/Mirumodapon', icon: 'brand-telegram' },
    { name: 'Email', url: 'mailto:mail@miru.cc', icon: 'mail' },
  ],
  sectionsTitle: '逛逛這個網站',
  sections: [
    {
      name: 'Projects',
      url: './projects/',
      icon: 'folder',
      description: '做過的專案：桌遊輔助工具、學校與社群的網站',
      accent: 'mauve',
    },
    {
      name: 'Apps',
      url: './apps/',
      icon: 'apps',
      description: '可以直接打開使用的小工具',
      accent: 'blue',
    },
    {
      name: 'Likes',
      url: './likes/',
      icon: 'heart',
      description: '我喜歡的軟體、主題與桌遊',
      accent: 'pink',
    },
    {
      name: 'About',
      url: './about/',
      icon: 'user-circle',
      description: '經歷、社群參與與聯絡方式',
      accent: 'green',
    },
    {
      name: 'Start Page',
      url: './start/',
      icon: 'device-gamepad-2',
      description: '街機風格的瀏覽器起始頁：時鐘、天氣與連結',
      accent: 'peach',
    },
    {
      name: 'Blog',
      url: 'https://blog.mirumo.net',
      icon: 'article',
      description: '寫下來的筆記與想法',
      accent: 'teal',
    },
  ],
  moreTitle: '其他小角落',
  more: [
    { name: 'Screen Message', url: './sm/', icon: 'message-2' },
    { name: 'MKEdit', url: './mkedit/', icon: 'markdown' },
    { name: 'Storybook', url: './storybook/', icon: 'components' },
  ],
  footer: '© 2026 Mirumo',
})
