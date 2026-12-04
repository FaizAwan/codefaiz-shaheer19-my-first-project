import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base './' makes asset paths relative so the build works from a sub-folder.
export default defineConfig({
  base: "./",
  plugins: [react()],
});