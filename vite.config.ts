import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // هر درخواستی که با /api شروع شود را می‌فرستد به بک‌اند
      "/api": {
        target: "http://localhost:3020",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""), // حذف کلمه /api از آدرس نهایی
      },
    },
  },
});
