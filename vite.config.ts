import tailwindcss from '@tailwindcss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

const config = defineConfig({
  plugins: [
    devtools(),
    nitro({
      rollupConfig: {
        external: [/^@sentry\//],
        onwarn(warning, warn) {
          // Suppress "use client" directive warnings from node_modules
          if (
            warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
            warning.message.includes('use client')
          ) {
            return
          }
          // Suppress empty chunk warnings from Nitro internal libs
          if (
            warning.code === 'EMPTY_BUNDLE' &&
            /_libs\//.test(warning.message)
          ) {
            return
          }
          warn(warning)
        },
      },
    }),
    tsconfigPaths({ projects: ['./tsconfig.json'] }),
    tailwindcss(),
    tanstackStart(),
    viteReact({
      babel: {
        plugins: ['babel-plugin-react-compiler'],
      },
    }),
  ],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
      },
      onwarn(warning, warn) {
        // Suppress "use client" directive warnings from node_modules
        if (
          warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
          warning.message.includes('use client')
        ) {
          return
        }
        // Suppress unused import warnings from node_modules
        if (
          warning.code === 'UNUSED_EXTERNAL_IMPORT' &&
          /node_modules\/(?:@tanstack|better-auth)/.test(warning.message)
        ) {
          return
        }
        warn(warning)
      },
    },
  },
})

export default config
