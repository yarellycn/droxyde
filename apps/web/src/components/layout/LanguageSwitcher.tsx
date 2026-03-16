"use client";

import {useLocale} from "next-intl";
import {usePathname, useRouter} from "next-intl/navigation";

const SUPPORTED_LOCALES = ["fr", "en"] as const;
type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export default function LanguageSwitcher() {
  const locale = useLocale() as SupportedLocale;
  const router = useRouter();
  const pathname = usePathname();

  const handleChangeLocale = (nextLocale: SupportedLocale) => {
    if (nextLocale === locale) return;
    router.replace(pathname, {locale: nextLocale});
  };

  return (
    <div className="flex gap-2 items-center">
      <button
        type="button"
        onClick={() => handleChangeLocale("fr")}
        className={`px-2 py-1 rounded ${
          locale === "fr" ? "bg-[#5865F2] text-white" : "bg-[#2f1c3d] text-gray-300"
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => handleChangeLocale("en")}
        className={`px-2 py-1 rounded ${
          locale === "en" ? "bg-[#5865F2] text-white" : "bg-[#2f1c3d] text-gray-300"
        }`}
      >
        EN
      </button>
    </div>
  );
}
