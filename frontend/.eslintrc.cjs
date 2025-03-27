const path = require("path");
// ref: https://github.com/iamturns/eslint-config-airbnb-typescript#user-content-i-wish-this-config-would-support-
// see also: https://github.com/iamturns/create-exposed-app/blob/master/.eslintrc.js
// see also: https://github.com/xojs/xo
module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: ["airbnb-base", "plugin:@typescript-eslint/recommended", "prettier"],
  ignorePatterns: ["dist", ".eslintrc.cjs"],
  parser: "@typescript-eslint/parser",
  rules: {
    "import/no-extraneous-dependencies": "off",
  },
  settings: {
    tailwindcss: {
      config: path.join(__dirname, "./tailwind.config.js"),
    },
    "import/extension": ["error", "always", { ignorePackages: true }],
    "import/resolver": {
      alias: {
        extensions: [".js", ".jsx", ".ts", ".tsx"],
        map: [
          ["@", "./src"],
          ["~dtos", "../dtos/src"],
        ],
      },
    },
  },
  overrides: [
    {
      files: ["src/**"],
      extends: [
        "airbnb",
        "airbnb-typescript",
        "airbnb/hooks",
        "plugin:react/jsx-runtime",
        "plugin:tailwindcss/recommended",
        "plugin:@typescript-eslint/recommended-type-checked",
        "plugin:@typescript-eslint/stylistic-type-checked",
        "prettier",
      ],
      parserOptions: {
        project: true,
      },
      plugins: ["react-refresh"],
      rules: {
        "react/jsx-props-no-spreading": "off",
        "react-refresh/only-export-components": [
          "warn",
          { allowConstantExport: true },
        ],
        "@typescript-eslint/no-unused-vars": "off", // already covered by ts(6133)
        // https://github.com/orgs/react-hook-form/discussions/9325#discussioncomment-4060566
        "@typescript-eslint/no-misused-promises": [
          "error",
          { checksVoidReturn: { attributes: false } },
        ],
        curly: ["error", "all"],
        "import/prefer-default-export": "off",
        "react/jsx-key": "error",
        "react/jsx-no-useless-fragment": ["error", { allowExpressions: true }], // https://github.com/jsx-eslint/eslint-plugin-react/issues/2584,
        "react/require-default-props": [
          "error",
          { functions: "defaultArguments" },
        ],
      },
    },
  ],
};
