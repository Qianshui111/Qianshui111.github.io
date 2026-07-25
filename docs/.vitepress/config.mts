import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // 用户站 https://Qianshui111.github.io 使用根路径
  // 若改成项目站 https://Qianshui111.github.io/blog/ ，请改为 base: '/blog/'
  base: '/',
  title: 'wls-blog',
  description: "wls's blog - help you help me",
  lastUpdated: true,
  cleanUrls: true,
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    outline: {
      label: '本页目录',
      level: [2, 3] // 同时显示 ## 和 ###
    },

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' },
      { text: 'Posts', link: '/posts/' }
    ],

    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      },
      {
        text: 'Posts',
        items: [
          { text: 'C++', link: '/posts/cplus' },
          { text: 'Git', link: '/posts/git' },
          { text: 'C#', link: '/posts/csharp' },
 	  { text: 'Math', link: '/posts/math' },
          { text: 'Markdown', link: '/posts/Markdown' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Qianshui111/Qianshui111.github.io' }
    ],

    search: {
      provider: 'local'
    },

    editLink: {
      pattern: 'https://github.com/Qianshui111/Qianshui111.github.io/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 wls'
    }
  }
})
