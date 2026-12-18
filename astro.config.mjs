// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
  // Published with GitHub Pages at https://juyens.github.io/mcnet-docs/.
  site: 'https://juyens.github.io',
  base: '/mcnet-docs',
  redirects: { '/start/what-is-mcnet/': '/mcnet-docs/' },
  integrations: [
    starlight({
      title: 'mcnet',
      description:
        'Describe a Minecraft server network in Git, run it with its secrets and deploy it.',
      // The build fails on a broken link or anchor.
      plugins: [starlightLinksValidator()],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/Juyens/mcnet' },
      ],
      sidebar: [
        {
          label: 'Getting started',
          items: [
            { label: 'What mcnet is', slug: '' },
            { label: 'Install', slug: 'start/install' },
            { label: 'First steps', slug: 'start/first-steps' },
          ],
        },
        {
          label: 'Concepts',
          items: [
            { label: 'The network repository', slug: 'concepts/network' },
            { label: 'Rules and .gitignore', slug: 'concepts/rules' },
            { label: 'Secrets and run', slug: 'concepts/secrets' },
            { label: 'The jar bucket', slug: 'concepts/bucket' },
            { label: 'Deploy', slug: 'concepts/deploy' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Create a server', slug: 'guides/create-server' },
            { label: 'Import an existing server', slug: 'guides/import' },
            { label: 'Add plugins', slug: 'guides/plugins' },
            { label: 'Set up the bucket', slug: 'guides/bucket' },
            { label: 'Deploy to a VPS', slug: 'guides/deploy-vps' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Commands', slug: 'reference/commands' },
            { label: 'server.json', slug: 'reference/server-json' },
            { label: 'Manifests', slug: 'reference/manifests' },
            { label: 'The --json report', slug: 'reference/json-report' },
            { label: 'Message codes', slug: 'reference/codes' },
            { label: 'Exit codes', slug: 'reference/exit-codes' },
          ],
        },
      ],
    }),
  ],
});
