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
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
      },
      description:
        'Describe a Minecraft server network in Git, run it with its secrets and deploy it.',
      // The build fails on a broken link or anchor.
      plugins: [starlightLinksValidator()],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/Juyens/mcnet' },
      ],
      sidebar: [
        {
          label: 'Getting started', translations: { es: 'Inicio' },
          items: [
            { label: 'What mcnet is', translations: { es: 'Qué es mcnet' }, slug: '' },
            { label: 'Install', translations: { es: 'Instalación' }, slug: 'start/install' },
            { label: 'First steps', translations: { es: 'Primeros pasos' }, slug: 'start/first-steps' },
          ],
        },
        {
          label: 'Concepts', translations: { es: 'Conceptos' },
          items: [
            { label: 'The network repository', translations: { es: 'El repositorio de la red' }, slug: 'concepts/network' },
            { label: 'Rules and .gitignore', translations: { es: 'Reglas y .gitignore' }, slug: 'concepts/rules' },
            { label: 'Secrets and run', translations: { es: 'Secretos y run' }, slug: 'concepts/secrets' },
            { label: 'The bucket', translations: { es: 'El bucket' }, slug: 'concepts/bucket' },
            { label: 'Deploy', translations: { es: 'Despliegue' }, slug: 'concepts/deploy' },
          ],
        },
        {
          label: 'Guides', translations: { es: 'Guías' },
          items: [
            { label: 'Create a server', translations: { es: 'Crear un servidor' }, slug: 'guides/create-server' },
            { label: 'Import an existing server', translations: { es: 'Importar un servidor existente' }, slug: 'guides/import' },
            { label: 'Add plugins', translations: { es: 'Agregar plugins' }, slug: 'guides/plugins' },
            { label: 'Set up the bucket', translations: { es: 'Configurar el bucket' }, slug: 'guides/bucket' },
            { label: 'Move a world to production', translations: { es: 'Llevar un mundo a producción' }, slug: 'guides/worlds' },
            { label: 'Deploy to a VPS', translations: { es: 'Desplegar en un VPS' }, slug: 'guides/deploy-vps' },
          ],
        },
        {
          label: 'Reference', translations: { es: 'Referencia' },
          items: [
            { label: 'Commands', translations: { es: 'Comandos' }, slug: 'reference/commands' },
            { label: 'server.json', translations: { es: 'server.json' }, slug: 'reference/server-json' },
            { label: 'Manifests', translations: { es: 'Manifiestos' }, slug: 'reference/manifests' },
            { label: 'The --json report', translations: { es: 'El informe de --json' }, slug: 'reference/json-report' },
            { label: 'Message codes', translations: { es: 'Códigos de mensaje' }, slug: 'reference/codes' },
            { label: 'Exit codes', translations: { es: 'Códigos de salida' }, slug: 'reference/exit-codes' },
          ],
        },
      ],
    }),
  ],
});
