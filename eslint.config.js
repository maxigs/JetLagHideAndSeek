import pluginJs from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig } from "eslint/config";
import pluginImportAlias from "eslint-plugin-import-alias";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

import tsconfig from "./tsconfig.json" with { type: "json" };

export default defineConfig(
    // Build output, generated files and folders that are not code
    { ignores: ["dist/", ".astro/", "public/", "patches/"] },
    {
        files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
        extends: [pluginJs.configs.recommended, tseslint.configs.recommended],
        languageOptions: { globals: globals.browser },
        plugins: {
            "import-alias": pluginImportAlias,
            "simple-import-sort": simpleImportSort,
        },
        rules: {
            "import-alias/import-alias": [
                "error",
                {
                    relativeDepth: 0,
                    aliases: Object.entries(tsconfig.compilerOptions.paths).map(
                        ([to, [from]]) => ({
                            alias: to.replace(/\*$/, ""),
                            matcher: from.replace(/^\.\//, "^"),
                        }),
                    ),
                },
            ],
            "@typescript-eslint/no-explicit-any": "off", // Would be great to remove all `any` types...
            "simple-import-sort/imports": "error",
            "simple-import-sort/exports": "error",
        },
    },
    {
        files: ["**/*.{jsx,tsx}"],
        extends: [eslintReact.configs["recommended-typescript"]],
    },
    {
        // shadcn/ui copies: forwardRef still works in React 19; keep the
        // components close to upstream instead of rewriting every one
        files: ["src/components/ui/**"],
        rules: { "@eslint-react/no-forward-ref": "off" },
    },
);
