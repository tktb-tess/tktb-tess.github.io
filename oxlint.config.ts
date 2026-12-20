import { defineConfig, type OxlintConfig } from 'oxlint';

export default defineConfig({
  options: { typeCheck: true, typeAware: true },
} satisfies OxlintConfig);
