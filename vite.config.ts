import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import mkcert from 'vite-plugin-mkcert'
import type { ConfigEnv, UserConfig } from 'vite'
import path from 'path'
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const env = loadEnv(mode, process.cwd(), '')

  const isSecure = env.SECURE === '1'
  const API_URL = isSecure ? env.VITE_API_URL_SECURE : env.VITE_API_URL
  const HOST_URL = isSecure ? env.VITE_HOST_URL_SECURE : env.VITE_HOST_URL

  return {
    plugins: [react(), tailwindcss(), tsconfigPaths(), isSecure ? mkcert() : null].filter(Boolean),
    server: {
      //@ts-ignore
      https: isSecure,
      host: true,
      port: parseInt(env.VITE_PORT || '5173'),
    },
    define: {
      IS_SECURE: JSON.stringify(isSecure),
      API_URL: JSON.stringify(API_URL),
      HOST_URL: JSON.stringify(HOST_URL),
      __APP_ENV__: JSON.stringify(env.APP_ENV),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src/'),
      },
    },
  }
})