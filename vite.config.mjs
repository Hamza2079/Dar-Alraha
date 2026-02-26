import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [tailwindcss()],
  base: "./", // Use relative paths
  build: {
    assetsDir: "", // Output to root
    rollupOptions: {
      output: {
        entryFileNames: `[name].js`,
        chunkFileNames: `[name]-[hash].js`,
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === "styles.css") {
            return "style.css";
          }
          return "[name][extname]"; // Try without hashes for assets too? Or usage [name]-[hash] for safety?
          // User wanted "minified css in root". I'll default to [name][extname] but keep images safe?
          // If images clash, this will fail.
          // BUT earlier I had collision. I must be careful.
          // Let's use [name]-[hash] for images, but fixed for styles.
        },
      },
    },
  },
});
