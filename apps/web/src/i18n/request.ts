import {getRequestConfig} from "next-intl/server";


const supportedLocales = ["fr", "en"] as const;
type SupportedLocale = (typeof supportedLocales)[number];
const fallbackLocale: SupportedLocale = "fr";

export default getRequestConfig(async ({locale}) => {
  const safeLocale: SupportedLocale =
    supportedLocales.includes(locale as SupportedLocale)
      ? (locale as SupportedLocale)
      : fallbackLocale;

  const messages = (await import(`../messages/${safeLocale}.json`)).default;

  return {
    locale: safeLocale,
    messages
  };
});

