import { defineConfig } from 'vite';
import purgecss from '@fullhuman/postcss-purgecss';
import cssnano from 'cssnano';

const isProd = process.env.NODE_ENV === 'production';

export default defineConfig({
  base: '/Portafolio-usando-vite/',
  build: {
    cssMinify: true,
    minify: true,
  },
  css: {
    postcss: {
      plugins: [
        ...(isProd
          ? [
              purgecss({
                content: ['./index.html'],
                defaultExtractor: (content) => content.match(/[\w-/:%]+(?<!:)/g) || [],
                safelist: [/^navbar/, /^hero/, /^btn/, /^section/, /^card/, /^grid/, /^footer/, /^container/],
              }),
              cssnano({ preset: 'default' }),
            ]
          : []),
      ],
    },
  },
});
