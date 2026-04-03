import { useLanguage } from "../context/LanguageContext";

/**
 * Hook to handle bilingual support using the inline ternary pattern:
 * language === 'en' ? 'English Text' : 'Spanish Text'
 */
export function useTranslation() {
  const { language, setLanguage } = useLanguage();

  const isEn = language === "en";
  const isEs = language === "es";

  return {
    language,
    setLanguage,
    isEn,
    isEs,
    // Helper function for quick inline translations in JSX
    t: (en: string, es: string) => (language === "en" ? en : es),
  };
}
