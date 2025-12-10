/**
 * Standalone Vite Configuration for Worker Sessions
 *
 * NOTE: This file is copied to /template-base/vite.config.ts in Docker,
 * then to sessions. It CANNOT import from @yoamigo/template-base because
 * that workspace package doesn't exist on the worker.
 *
 * Uses dynamic import for @preact/preset-vite since it's only needed
 * in production builds and not installed in dev sessions.
 */

import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import path from 'path'
import type { AliasOptions, UserConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default async ({ mode }: { mode: string }): Promise<UserConfig> => {
  const isProd = mode === 'production'

  // Only import preact plugin when needed (production builds)
  // This avoids "Cannot find package" errors in dev sessions
  const plugins = isProd
    ? [(await import('@preact/preset-vite')).default()]
    : [react()]

  const aliasArray: AliasOptions = [
    // Production: React -> Preact + editable components -> static
    ...(isProd
      ? [
          { find: 'react', replacement: 'preact/compat' },
          { find: 'react-dom/test-utils', replacement: 'preact/test-utils' },
          { find: 'react-dom/client', replacement: 'preact/compat/client' },
          { find: 'react-dom', replacement: 'preact/compat' },
          { find: 'react/jsx-runtime', replacement: 'preact/jsx-runtime' },
          // Components -> production static versions (removes Tiptap, editing UI)
          // Use regex with $ anchor to only match exact barrel import, not sub-paths like .css files
          { find: /^@\/core\/components$/, replacement: path.resolve(__dirname, './core/components/index.prod.ts') },
          // Content loader -> production version (no HMR)
          { find: /^@\/lib\/utils\/content-loader$/, replacement: path.resolve(__dirname, './src/lib/utils/content-loader.prod.ts') },
        ]
      : []),

    // Template path aliases
    { find: '@/core', replacement: path.resolve(__dirname, './core') },
    { find: '@', replacement: path.resolve(__dirname, './src') },
    { find: '@components', replacement: path.resolve(__dirname, './src/components') },
    { find: '@lib', replacement: path.resolve(__dirname, './src/lib') },
    { find: '@assets', replacement: path.resolve(__dirname, './assets') },
  ]

  return {
    plugins,
    envPrefix: 'YA_',
    publicDir: 'public',
    resolve: {
      alias: aliasArray,
      dedupe: ['react', 'react-dom'],
    },
    server: {
      port: 5173,
      strictPort: false,
      hmr: { clientPort: undefined, host: undefined, protocol: undefined },
    },
    base: './',
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: 'build/[name].[hash].js',
          chunkFileNames: 'build/[name].[hash].js',
          assetFileNames: 'build/[name].[hash].[ext]',
        },
      },
    },
  }
}
