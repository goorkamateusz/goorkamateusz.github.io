import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      Components: path.resolve(__dirname, "src/Components"),
      Services: path.resolve(__dirname, "src/Services"),
      Pages: path.resolve(__dirname, "src/Pages"),
      Utils: path.resolve(__dirname, "src/Utils"),
      Img: path.resolve(__dirname, "src/Img")
    }
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js"
  },
  build: {
    outDir: "build"
  }
});
