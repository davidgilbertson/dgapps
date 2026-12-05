import { join } from "node:path";
import js from "@eslint/js";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import globals from "globals";

export default defineConfig([
  includeIgnoreFile(join(import.meta.dirname, ".gitignore")),
  js.configs.recommended,
  {
    files: ["src/**/*.{js,jsx}", "public/**/*.js"],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    files: ["vite.config.js"],
    languageOptions: { globals: globals.nodeBuiltin },
  },
]);
