import { config } from "@repo/eslint-config/base";
import { globalIgnores } from "eslint/config";

export default [
  globalIgnores(["generated/**", "client.cjs", "client.js"]),
  ...config,
];
