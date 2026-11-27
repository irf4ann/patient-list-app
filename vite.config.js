import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    devtools: { apply: 'serve' },
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: 'https://demo.lupinary.com',
          changeOrigin: true,
          secure: true,
          configure(proxy) {
            proxy.on('proxyReq', request => {
              const credentials = `${env.VITE_API_USERNAME}:${env.VITE_API_PASSWORD}`
              request.setHeader('Authorization', 'Basic ' + Buffer.from(credentials).toString('base64'))
            })
          },
        },
      },
    },
  }
})
