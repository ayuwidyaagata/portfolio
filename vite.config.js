import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { resolve, dirname} from "path"
import { fileURLToPath } from "url"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "#components": resolve(dirname(fileURLToPath(import.meta.url)), "components"),
      "#constans": resolve(dirname(fileURLToPath(import.meta.url)), "constans"),
      "#store": resolve(dirname(fileURLToPath(import.meta.url)), "store"),
      "#hoc": resolve(dirname(fileURLToPath(import.meta.url)), "hoc"),
      "#windows": resolve(dirname(fileURLToPath(import.meta.url)), "windows"),
    }
  }
})
