import fr from "./fr.json";
import en from "./en.json";

export const messages = {
  fr,
  en,
};

export type AppLocale = keyof typeof messages;