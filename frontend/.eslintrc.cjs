const path = require("path");

module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    "plugin:@typescript-eslint/recommended",
    "plugin:react-hooks/recommended",
    "plugin:tailwindcss/recommended",
    "prettier",
  ],
  ignorePatterns: ["dist", ".eslintrc.cjs"],
  parser: "@typescript-eslint/parser",
  plugins: ["react-refresh"],
  rules: {
    "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
    "react-hooks/static-components": "off",
    "react-hooks/immutability": "off",
    "@typescript-eslint/no-unused-vars": "off",
    "tailwindcss/no-custom-classname": "off",
    curly: ["error", "all"],
  },
  settings: {
    tailwindcss: {
      config: path.join(__dirname, "./tailwind.config.js"),
    },
  },
};
