export default {
  input: ["src/**/*.{js,jsx,ts,tsx}"],
  output: "src/shared/i18n/locales/$LOCALE/$NAMESPACE.json",
  locales: ["en", "ar"],
  defaultNamespace: "translation",
  createOldCatalogs: true,
};
