import path from 'node:path'
import { WeappTailwindcss } from 'weapp-tailwindcss/vite'
import { defineConfig } from 'weapp-vite'

console.log('NODE_ENV', process.env.NODE_ENV)

export default defineConfig({
  weapp: {
    srcRoot: 'src',
    autoRoutes: true,
    appPrelude: {
      mode: 'require',
      webRuntime: true,
    },
  },
  plugins: [
    WeappTailwindcss({
      cssEntries: [path.resolve(import.meta.dirname, 'src/app.css')],
      cssOptions: {
        rem2rpx: true,
      },
    }),
  ],
})
