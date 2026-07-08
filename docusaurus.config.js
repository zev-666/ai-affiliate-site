// @ts-check
const {themes: prismThemes} = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AI 自動化工具推薦站',
  tagline: '用 AI 自動化提升你的工作效率 — 實測、教學、比較',
  favicon: 'img/logo.svg',

  // 上線後請改成你自己的網域，例如 Vercel 給你的 https://xxx.vercel.app
  url: 'https://your-site.vercel.app',
  baseUrl: '/',

  organizationName: 'your-github-username', // GitHub Pages 部署時使用
  projectName: 'ai-affiliate-site',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'zh-Hant',
    locales: ['zh-Hant'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: undefined,
        },
        blog: {
          showReadingTime: true,
          editUrl: undefined,
          blogTitle: '工具教學與評測',
          blogDescription: '最新 AI 自動化工具教學、實測與推薦',
          postsPerPage: 10,
          blogSidebarTitle: '最新文章',
          blogSidebarCount: 10,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'AI 工具推薦站',
        logo: {
          alt: 'Logo',
          src: 'img/logo.svg',
        },
        items: [
          {to: '/blog', label: '文章教學', position: 'left'},
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: '工具指南',
          },
          {
            href: 'https://github.com/your-github-username/ai-affiliate-site',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '內容',
            items: [
              {label: '文章教學', to: '/blog'},
              {label: '工具指南', to: '/docs/intro'},
            ],
          },
          {
            title: '關於',
            items: [
              {label: '免責聲明', to: '/disclosure'},
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} AI 工具推薦站. 本站部分連結為聯盟推廣連結 (Affiliate Links)。`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

module.exports = config;
