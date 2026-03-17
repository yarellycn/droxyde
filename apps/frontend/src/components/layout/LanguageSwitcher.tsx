"use client"
import {useLocale} from "next-intl";
import { handleChangeLocale } from "@/i18n/change-cookie";

// Composant de changement de langue pour permettre à l'utilisateur de basculer entre les langues prises en charge (français et anglais) en mettant à jour le cookie de locale 

const SUPPORTED_LOCALES = ["fr", "en"] as const;
type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

// Le composant affiche deux boutons pour les langues disponibles et applique des styles conditionnels pour indiquer la langue actuellement sélectionnée. 
// Lorsqu'un bouton est cliqué, la fonction handleChangeLocale est appelée pour mettre à jour le cookie de locale, ce qui entraîne une re-render de l'application avec la nouvelle langue sélectionnée.

export default function LanguageSwitcher() {
  const locale = useLocale() as SupportedLocale;

return (
  <div className="fixed top-4 right-4 z-[9999] flex gap-2">
    <button
      type="button"
      onClick={() => handleChangeLocale("fr")}
      className={`px-3 py-1 rounded ${
        locale === "fr"
          ? "bg-[#5865F2] text-white"
          : "bg-[#2f1c3d] text-gray-300 hover:bg-[#5865F2] hover:text-white"
      }`}
    >
      FR
    </button>
    <button
      type="button"
      onClick={() => handleChangeLocale("en")}
      className={`px-3 py-1 rounded ${
        locale === "en"
          ? "bg-[#5865F2] text-white"
          : "bg-[#2f1c3d] text-gray-300 hover:bg-[#5865F2] hover:text-white"
      }`}
    >
      EN
    </button>
  </div>
);
}
