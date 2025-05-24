import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import languageFR from "./locales/fr/languageFR.json";
import languageAR from "./locales/ar/languageAR.json";

const debug = () => {
  if (process.env.NODE_ENV === "production") return false;
  else return true;
};
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ar: languageAR,
      fr: languageFR,
    },
    fallbackLng: "fr",
    /* debugger For Development environment */
    debug: debug(),
    ns: ["translations"],
    defaultNS: "translations",
    keySeparator: ".",
    interpolation: {
      escapeValue: false,
      formatSeparator: ",",
    },
    react: {
      useSuspense: false,
      bindI18n: "languageChanged",
      bindStore: "removed added updated",
      nsMode: "default",
    },
  });

export default i18n;
