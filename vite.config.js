import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ isPreview }) => ({
  plugins: [tailwindcss()],
  appType: isPreview ? "mpa" : "spa",
}));
