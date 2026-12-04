
import hhEslintConfigHelper from "@houheaven/eslint-config-helper";

export default [
  {
    ignores: [
      ".agents/**",
      ".changeset/**",
      ".claude/**",
      ".stuff/**",
      ".trae/**",
      ".vscode/**",
      "packages/kit-vue2/**",
      "**/dist/**",
      "**/node_modules/**",
      "**/.turbo/**",
    ],
  },
  ...hhEslintConfigHelper.configs.es6,
  ...hhEslintConfigHelper.configs.typescript,
  ...hhEslintConfigHelper.configs.vue3Ts,
  ...hhEslintConfigHelper.configs.reactTsx,
  // {
  //   rules: {
  //     "@typescript-eslint/consistent-return": "off",
  //     "react/jsx-one-expression-per-line": "off",
  //   },
  // },
  // {
  //   settings: {
  //     "import/resolver": {
  //       typescript: {
  //         alwaysTryTypes: true,
  //         extensions: [".js", ".jsx", ".ts", ".tsx"],
  //       },
  //     },
  //   },
  // },
];
