// hooks/useTranslation.ts
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../locales/translations';

export const useTranslation = () => {
  const { language } = useLanguage();
  return (key: string): string =>
    translations[language]?.[key] || key;
};
