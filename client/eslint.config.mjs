import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import eslintPluginPrettier from "eslint-plugin-prettier";
import tsParser from "@typescript-eslint/parser";
import reactPlugin from "eslint-plugin-react";
import reactHooksPlugin from "eslint-plugin-react-hooks";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

const eslintConfig = [
    ...compat.extends("plugin:@typescript-eslint/recommended"),
    {
        files: ["**/*.{ts,tsx}"],
        languageOptions: {
            parser: tsParser
        },
        plugins: {
            prettier: eslintPluginPrettier,
            react: reactPlugin,
            "react-hooks": reactHooksPlugin,
        },
        rules: {
            "prettier/prettier": "error",
            "react/react-in-jsx-scope": "off",
        },
    },
];

export default eslintConfig;
