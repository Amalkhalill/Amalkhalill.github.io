import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Load the built script with "defer" so index.html also opens by double click.
const plainScript = {
  name: 'plain-script',
  enforce: 'post',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace('type="module" crossorigin', 'defer').replace('rel="stylesheet" crossorigin', 'rel="stylesheet"'),
};

// GitHub Pages only serves files that exist. So every known address gets its own copy
// of index.html, and 404.html covers projects that are added later on the admin page.
const pageCopies = {
  name: 'page-copies',
  apply: 'build',
  buildStart: () => rm('../assets', { recursive: true, force: true }),
  async closeBundle() {
    const html = await readFile('../index.html', 'utf8');
    const { projects } = JSON.parse(await readFile('src/data/content.json', 'utf8'));
    const save = async (folder, base, title) => {
      if (folder) await mkdir(`../${folder}`, { recursive: true });
      const page = html.replace('<head>', `<head>\n    <base href="${base}" />`);
      await writeFile(folder ? `../${folder}/index.html` : '../404.html', title ? page.replace(/<title>.*<\/title>/, `<title>${title}</title>`) : page);
    };
    for (const project of projects.filter((p) => p.featured)) {
      await save(`projects/${project.slug}`, '../../', `${project.title}, by Amal Khalil`);
    }
    await save('admin', '../');
    await save('', '/');
  },
};

// The build goes to the main folder of the repository, which GitHub Pages serves.
// config.js, images, the CV and the icon live only there, so a build never changes them.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  publicDir: command === 'build' ? false : '..',
  plugins: [react(), plainScript, pageCopies],
  build: { outDir: '..', emptyOutDir: false, modulePreload: false, rollupOptions: { output: { format: 'iife' } } },
}));
