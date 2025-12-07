// @ts-check
// A type-check comment might not be needed for basic config if not using TypeScript

const config = {
  title: 'Physical AI Textbook', // FR-006: Appropriate project title
  tagline: 'Foundations of Physical AI and Humanoid Robotics',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://physical-ai-textbook.com', // Updated URL
  // Set the /baseUrl/ of your site here
  baseUrl: '/', // FR-006: Base URL

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'your-org', // Update with your GitHub org/user name.
  projectName: 'physical-ai-textbook', // Update with your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          path: './textbook_chapters', // FR-002: Source docs from here
          routeBasePath: '/', // Serve docs from the root URL
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/your-org/physical-ai-textbook/tree/main/', // Update with your repo edit URL
        },
        blog: {
          showReadingTime: true,
          path: './blog', // Explicitly set blog content path
          authorsMapPath: 'authors.yml', // Corrected authors map path (relative to blog content directory)
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/your-org/physical-ai-textbook/tree/main/', // Update with your repo edit URL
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
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      navbar: {
        title: 'Physical AI Textbook',
        logo: {
          alt: 'Physical AI Textbook Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Chapters',
          },
          {to: '/blog', label: 'Blog', position: 'left'}, // Keeping blog for now, can remove later if not needed
          {
            href: 'https://github.com/your-org/physical-ai-textbook', // Update with your GitHub repo URL
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Chapters',
                to: '/', // Link to the docs root
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Stack Overflow',
                href: 'https://stackoverflow.com/questions/tagged/docusaurus',
              },
              {
                label: 'Discord',
                href: 'https://discordapp.com/invite/docusaurus',
              },
              {
                label: 'Twitter',
                href: 'https://twitter.com/docusaurus',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Blog',
                to: '/blog',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/your-org/physical-ai-textbook', // Update with your GitHub repo URL
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Physical AI Textbook Project. Built with Docusaurus. MADE BY MUHAMMAD MOOSA.`, // Added author credit
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

import {themes as prismThemes} from 'prism-react-renderer';

export default config;
