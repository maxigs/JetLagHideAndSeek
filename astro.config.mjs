// @ts-check
import process from "node:process";

import partytown from "@astrojs/partytown";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { AstroPWAIntegration } from "@vite-pwa/astro";
import { defineConfig } from "astro/config";

// Where the site is served (see DEPLOY.md). In order:
// - SITE_URL: set by the GitHub Pages workflow (https://<owner>.github.io/<repo>,
//   or the repository variable SITE_URL), or by hand (e.g. a custom domain)
// - CI_PAGES_URL, set automatically by GitLab CI, e.g.
//   https://<user>.gitlab.io/JetLagHideAndSeek or https://<project>-<id>.gitlab.io
// - the original GitHub Pages site
const pagesUrl = new URL(
    process.env.SITE_URL ||
        process.env.CI_PAGES_URL ||
        "https://taibeled.github.io/JetLagHideAndSeek",
);
const site = pagesUrl.origin;
const base = pagesUrl.pathname.replace(/\/+$/, "") || "/";

// https://astro.build/config
export default defineConfig({
    integrations: [
        react(),
        partytown({
            config: {
                forward: ["dataLayer.push"],
            },
        }),
        AstroPWAIntegration({
            // A new deploy installs in the background and is used from the
            // next visit on. No forced reload: that would interrupt a game.
            registerType: "autoUpdate",
            injectRegister: "script-defer",
            generateSW: {
                // Partytown (analytics) is loaded from the network as before;
                // its sandbox page would be precached under a URL that does
                // not exist, and one failing entry stops the worker installing
                globIgnores: ["**/node_modules/**", "~partytown/**"],
            },
            manifest: {
                name: "Jet Lag Hide and Seek Map Generator",
                short_name: "Map Generator",
                description:
                    "Automatically generate maps for Jet Lag The Game: Hide and Seek with ease! Simply name the questions and watch the map eliminate hundreds of possibilities in seconds.",
                // Relative to the manifest, which is served at the base path
                icons: [
                    {
                        src: "JLIcon.png",
                        sizes: "1080x1080",
                        type: "image/png",
                    },
                    {
                        src: "android-chrome-192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                    },
                    {
                        src: "android-chrome-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                    },
                ],
                theme_color: "#1F2F3F",
            },
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
    devToolbar: {
        enabled: false,
    },
    site,
    base,
});
