import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import globals from "globals";
import prettier from "eslint-config-prettier/flat";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default defineConfig([
    {
        ignores: ["dist/**", "src/generated/**", "src-tauri/target/**", "eslint.config.ts"],
    },
    js.configs.recommended,
    ...tseslint.configs.strictTypeChecked,
    {
        files: ["**/*.{ts,tsx}"],
        languageOptions: {
            globals: globals.browser,
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            "@typescript-eslint/no-unused-vars": [
                "error",
                { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
            ],
            "@typescript-eslint/triple-slash-reference": ["error", { types: "always" }],
        },
    },
    {
        files: ["src/**/*.{ts,tsx}"],
        ...reactHooks.configs.flat.recommended,
    },
    {
        files: ["vite.config.ts"],
        languageOptions: { globals: globals.node },
    },
    prettier,
]);
