/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Y7 Labs Research',
  tagline: 'Learn. Build. Serve.',
  url:
    process.env.DOCS_DEPLOY_TARGET === 'cloudflare'
      ? 'https://research.y7labs.studio'
      : 'https://y7-labs.github.io',
  baseUrl: process.env.DOCS_DEPLOY_TARGET === 'cloudflare' ? '/' : '/research-interests/',
  organizationName: 'Y7-Labs',
  projectName: 'research-interests',
  onBrokenLinks: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},
  trailingSlash: false,
  i18n: {defaultLocale: 'en', locales: ['en', 'fr']},
  presets: [
    [
      'classic',
      {
        docs: {routeBasePath: '/', sidebarPath: './sidebars.js', showLastUpdateTime: false},
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'Y7 Labs Research',
      logo: {alt: 'Y7 Labs symbol', src: 'img/y7-symbol.svg'},
      items: [
        {href: 'https://y7labs.studio', label: 'Y7 Labs Studio', position: 'right'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [{title: 'Y7 Labs', items: [{label: 'Y7 Labs Studio', href: 'https://y7labs.studio'}]}],
      copyright: `© ${new Date().getFullYear()} Y7 Labs Studio`,
    },
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
  },
};
module.exports = config;
