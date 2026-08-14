import { defineConfig } from 'weapp-vite'

export default defineConfig({
  weapp: {
    srcRoot: 'src',
    autoRoutes: true,
    appPrelude: {
      webRuntime: true,
    },
    autoImportComponents: false,
  },
})
