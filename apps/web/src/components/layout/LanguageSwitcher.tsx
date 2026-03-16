"use client";

import {useLocale} from "next-intl";
import {usePathname, useRouter} from "@/i18n/navigation";

const SUPPORTED_LOCALES = ["fr", "en"] as const;
type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export default function LanguageSwitcher() {
  const locale = useLocale() as SupportedLocale;
  const router = useRouter();
  const pathname = usePathname();

const handleChangeLocale = (nextLocale: SupportedLocale) => {
  if (nextLocale === locale) return;

  document.cookie = `locale=${nextLocale}; path=/; max-age=31536000`;
  router.replace(pathname);
};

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
