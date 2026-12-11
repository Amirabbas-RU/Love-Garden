import type { Lang } from "@/lib/i18n";
import { LANG_COOKIE } from "@/lib/i18n";
import { cookies } from "next/headers";

export { LANG_COOKIE };

export async function getLang(): Promise<Lang> {
  const jar = await cookies();
  return jar.get(LANG_COOKIE)?.value === "fa" ? "fa" : "en";
}
