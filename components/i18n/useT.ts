import { en } from "@/components/i18n/en";
import { es } from "@/components/i18n/es";
import { pt } from "@/components/i18n/pt";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const dictionaries = { en, es, pt } as const;

type Dictionary = (typeof dictionaries)[keyof typeof dictionaries];

function getByPathAny(obj: unknown, path: string): unknown {
  const parts = path.split(".");
  let current: any = obj;
  for (const p of parts) {
    if (!current || typeof current !== "object" || !(p in current)) {
      return undefined;
    }
    current = current[p];
  }
  return current;
}

function getByPathString(obj: unknown, fallback: unknown, path: string): string {
  const value = getByPathAny(obj, path) ?? getByPathAny(fallback, path);
  return typeof value === "string" ? value : path;
}

export function useT() {
  const { lang } = useLanguage();
  const dict: Dictionary = dictionaries[lang];

  return {
    lang,
    t: (key: string) => getByPathString(dict, en, key),
    get: (key: string) => getByPathAny(dict, key) ?? getByPathAny(en, key),
  };
}

