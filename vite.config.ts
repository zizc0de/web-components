import { URL, fileURLToPath } from 'node:url';
// import dts from 'vite-plugin-dts';
import { extname, relative, resolve } from 'path';
import { globSync } from 'glob';
import { defineConfig } from 'vite';

const config = defineConfig({
  // plugins: [dts({
  //   include: ['lib'],
  // })],
  build: {
    copyPublicDir: false,
    lib: {
      entry: resolve(__dirname, 'lib/main.ts'),
      formats: ['es'],
    },
    rollupOptions: {
      external: ['lit'],
      input: Object.fromEntries(
        globSync(['lib/**/*.ts'], {
          ignore: ['lib/**/*.d.ts'],
        }).map((file) => {
          // This remove `lib/` as well as the file extension from each
          // file, so e.g. lib/nested/foo.js becomes nested/foo
          const entryName = relative(
            'lib',
            file.slice(0, file.length - extname(file).length),
          );
          // This expands the relative paths to absolute paths, so e.g.
          // src/nested/foo becomes /project/src/nested/foo.js
          const entryUrl = fileURLToPath(new URL(file, import.meta.url));
          return [entryName, entryUrl];
        }),
      ),
      output: {
        assetFileNames: 'assets/[name][extname]',
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
      },
    },
  },
});

export default config;
