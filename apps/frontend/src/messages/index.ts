import fr from "./fr.json";
import en from "./en.json";
// Ce fichier centralise les messages de traduction pour les différentes langues prises en charge par l'application (français et anglais).
export const messages = {
  fr,
  en,
};

export type AppLocale = keyof typeof messages;