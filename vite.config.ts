import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "VITE_");
  const configuredBase = env.VITE_BASE_PATH;
  const basePath = configuredBase?.replace(/^\/+|\/+$/g, "");
  const base = configuredBase === "./" ? "./" : basePath ? `/${basePath}/` : "/";

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: "autoUpdate",
        includeAssets: [
          "favicon/favicon.ico",
          "favicon/favicon-16x16.png",
          "favicon/favicon-32x32.png",
          "favicon/apple-touch-icon.png",
        ],
        manifest: {
          name: "MovieHub Local",
          short_name: "MovieHub",
          description: "Browse and play your local movie library in your browser.",
          theme_color: "#09090b",
          background_color: "#09090b",
          display: "standalone",
          start_url: base,
          scope: base,
          icons: [
            {
              src: `${base}favicon/android-chrome-192x192.png`,
              sizes: "192x192",
              type: "image/png",
              purpose: "any",
            },
            {
              src: `${base}favicon/android-chrome-512x512.png`,
              sizes: "512x512",
              type: "image/png",
              purpose: "maskable",
            },
          ],
        },
      }),
    ],
  };
});
