import tailwind from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  root: r("."), base: "./", publicDir: r("../public"),
  plugins: [react(), tailwind()],
  css: { postcss: { plugins: [] } },
  resolve: { alias: { "@": r("../src"), "next/navigation": r("./next-stub.ts") } },
  define: { "process.env.NEXT_PUBLIC_ASSET_BASE": '"./"', "process.env": "{}" },
  build: { outDir: r("./dist"), emptyOutDir: true, chunkSizeWarningLimit: 1500, rollupOptions: { output: { entryFileNames: "assets/[name].js", chunkFileNames: "assets/[name].js", assetFileNames: "assets/[name][extname]" } } },
});
