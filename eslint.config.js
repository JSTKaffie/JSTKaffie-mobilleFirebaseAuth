// https://docs.expo.dev/guides/using-eslint/
//onderstaande toegevoegd om eslint te laten werken met prettier, zie https://prettier.io/docs/en/integrating-with-linters.html#eslint-and--prettierconfigjs
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const eslintPluginPrettierRecommended = require("eslint-plugin-prettier/recommended");
module.exports = defineConfig([
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    ignores: ["dist/*"],
    rules: {
      "prettier/prettier": [
        "error",
        {
          endOfLine: "auto",
        },
      ],
      "no-multiple-empty-lines": ["warn", { max: 1 }],
    },
  },
]);
