import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import { beforeAll, vi } from "vitest"
import { resolve } from "node:path"

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["vitest-setup.ts"]
  },
  resolve: {
    alias: [{ find: "@", replacement: resolve(__dirname, "./src") }]
  },
})
