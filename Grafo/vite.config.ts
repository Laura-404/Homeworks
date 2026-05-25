import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["react-d3-graph", "d3-drag"],
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
});