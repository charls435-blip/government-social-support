import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { RTL_LANGUAGES } from "@/shared/constants";

export const useRTL = () => {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;
  const isRTL = RTL_LANGUAGES.includes(currentLanguage);

  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = currentLanguage;
  }, [isRTL, currentLanguage]);

  return { isRTL, currentLanguage };
};
