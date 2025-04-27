import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  resolve: {
    alias: [
      { find: "@", replacement: "/src" },
      { find: "@assets", replacement: "/src/assets" },
      { find: "@data", replacement: "/src/data" },
      { find: "@components", replacement: "/src/components" },
      { find: "@lib", replacement: "/src/lib" },
      { find: "@routes", replacement: "/src/routes" },
      { find: "@styles", replacement: "/src/styles" },
      { find: "@utils", replacement: "/src/utils" },
      { find: "@main", replacement: "/src/routes/main" },
      { find: "@intro", replacement: "/src/routes/intro" },
      { find: "@cast", replacement: "/src/routes/cast" },
      { find: "@director", replacement: "/src/routes/director" },
      { find: "@dramaturg", replacement: "/src/routes/dramaturg" },
      { find: "@sketch", replacement: "/src/routes/sketch" },
      { find: "@archive", replacement: "/src/routes/archive" },
    ],
  },
})
