"use client";
import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import clsx from "clsx";
import { useParams } from "next/navigation";
import { Locale } from "next-intl";
import { useState, useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import GlobalIcon from "../Icons/GlobalIcon";

export default function LocaleSwitcher() {
  const t = useTranslations("LocaleSwitcher");
  const locale = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const params = useParams();
  const [showItems, setShowItems] = useState(false);

  function onSelectChange(nextLocale: Locale) {
    startTransition(() => {
      console.log("changing to locale:", nextLocale, "current:", locale);
      router.replace(
        // @ts-expect-error -- TypeScript will validate that only known `params`
        // are used in combination with a given `pathname`. Since the two will
        // always match for the current route, we can skip runtime checks.
        { pathname, params },
        { locale: nextLocale }
      );
    });
  }

  return (
    <label
      className={clsx(
        "relative text-gray-400",
        isPending && "transition-opacity [&:disabled]:opacity-30"
      )}
    >
      <p className="sr-only">{t("label")}</p>

      <button
        type="button"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-mintGreen p-1 text-white"
        onClick={() => {
          setShowItems((prev) => !prev);
        }}
      >
        {showItems ? "X" :  <GlobalIcon className="h-8 w-8 pointer-events-none" />}
      </button>

      <div
        className={`absolute transition-all duration-300 ${
          showItems
            ? "bottom-full left-1/2 mb-2 -translate-x-1/2"
            : "bottom-full left-1/2 mb-1 -translate-x-1/2 opacity-0"
        }`}
      >
        <div className="animate-zoom-in flex origin-bottom items-center gap-2">
          {routing.locales.map((cur, index) => (
            <button
              key={cur}
              type="button"
              className="mb-5 flex h-11 w-11 transform items-center justify-center rounded-full bg-mintGreen text-xs text-white transition-all duration-300 first:-mb-3 last:-mb-3 hover:scale-110"
              style={{
                animation: `slide-up 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards`,
                animationDelay: `${index * 0.05}s`,
                opacity: 0,
                transform: "translateY(10px)",
              }}
              onClick={() => onSelectChange(cur as Locale)}
            >
              {t("locale", { locale: cur })}
            </button>
          ))}
        </div>
      </div>
    </label>
  );
}
