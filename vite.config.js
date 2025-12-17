import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // GitHub Pagesの場合: base: '/リポジトリ名/'
  // 開発時とビルド時で自動切り替え
  base: process.env.NODE_ENV === 'production' ? './' : '/',
  server: {
    host: true,
    port: 5173,
  },
});
