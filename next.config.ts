import type { NextConfig } from "next";

/**
 * Прототип кабинета покупателя — чисто статическое приложение
 * (моковые данные и учебный PDF лежат в бандле), поэтому Next.js
 * экспортирует его в `out/`, и его можно бесплатно разместить
 * на любом статическом хостинге: Vercel, GitHub Pages, Netlify, Cloudflare Pages.
 *
 * Для GitHub Pages (сайт проекта https://<user>.github.io/<repo>/)
 * при сборке указывается базовый путь:
 *   NEXT_PUBLIC_BASE_PATH=/<repo> npm run build
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Опционально: разрешённые источники для dev-сервера (если он запущен
 * за прокси с другим доменом). Задаётся переменной NEXT_DEV_ORIGINS,
 * в репозиторий никакие локальные адреса не фиксируются.
 */
const devOrigins = process.env.NEXT_DEV_ORIGINS
  ? process.env.NEXT_DEV_ORIGINS.split(",").map((s) => s.trim())
  : undefined;

const nextConfig: NextConfig = {
  output: "export",
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  ...(devOrigins ? { allowedDevOrigins: devOrigins } : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
