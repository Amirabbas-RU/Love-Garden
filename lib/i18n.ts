import type { ReactNode } from "react";

export type Lang = "en" | "fa";

export const LANG_COOKIE = "lg-lang";

// A bilingual string: English text plus its Persian translation.
export type L = { en: string; fa: string };
export const l = (en: string, fa: string): L => ({ en, fa });

// Resolve a bilingual string (or plain string) for the active language.
export function tr(value: L | string, lang: Lang): string {
  return typeof value === "string" ? value : value[lang];
}

// --- UI strings -------------------------------------------------------------
export const S = {
  skip: l("Skip to content", "پرش به محتوا"),
  homeWordmark: l("Love Garden", "باغ عشق"),
  heroBefore: l("Say it with", "با"),
  heroAccent: l("flowers.", "گل‌ها"),
  heroAfter: l("", "بگو"),
  createColor: l("Create a bouquet", "یک دسته گل بساز"),
  blackWhite: l("Black & white", "سیاه و سفید"),
  exploreGarden: l("Explore the garden", "باغ را ببین"),
  gardenWordmark: l("The garden.", "باغ."),
  gardenEmpty: l("The garden is waiting for its first flowers.", "باغ منتظر اولین گل‌هایش است."),
  moreBouquets: l("More bouquets", "دسته‌گل‌های بیشتر"),
  gardenResting: l("The garden is resting", "باغ در حال استراحت است"),
  gardenLoadFail: l("We couldn’t load the bouquets. Please try again shortly.", "نتوانستیم دسته‌گل‌ها را بارگذاری کنیم. لطفاً کمی بعد دوباره تلاش کنید."),
  backHome: l("Back home", "بازگشت به خانه"),
  gardenBeauty: l("A little garden beauty.", "زیباییِ کوچکی از باغ."),
  backToGarden: l("Back to the garden", "بازگشت به باغ"),
  makeYourOwn: l("Make your own", "یکی برای خودت بساز"),

  // Flower picker
  pickBlooms: l("Pick your blooms.", "گل‌هایت را انتخاب کن."),
  addFlower: l("Add", "افزودن"),
  removeOne: l("Remove one", "حذف یک"),
  chooseStems: l("Choose 6–10 stems.", "۶ تا ۱۰ شاخه انتخاب کن."),
  moreToStart: (n: number, lang: Lang) =>
    lang === "fa" ? `· ${toFaDigits(n)} شاخه دیگر تا شروع` : `· ${n} more to start`,
  full: l("Full", "کامل"),
  ready: l("Ready", "آماده"),
  birthMonth: l("Birth Month", "ماه تولد"),

  // Customizer
  makeItYours: l("Make it yours.", "مخصوصِ خودت کن."),
  shuffle: l("Shuffle", "بهم‌ریختن"),
  greenery: l("Greenery", "سبزه"),
  ribbon: l("Ribbon", "روبان"),
  wrap: l("Wrap", "کاغذ کادو"),
  giftTag: l("Gift tag", "کارت هدیه"),
  optional: l("Optional", "اختیاری"),
  forYou: l("For you", "برای تو"),
  rose: l("Rose", "سرخ"),
  sage: l("Sage", "مریم‌گلی"),
  ivory: l("Ivory", "عاجی"),
  none: l("None", "بدون"),
  cream: l("Cream", "کرم"),
  blush: l("Blush", "صورتی"),

  // Card writer
  littleNote: l("A little note.", "یک یادداشت کوچک."),
  cardStyle: l("Card style", "طرح کارت"),
  classic: l("Classic", "کلاسیک"),
  botanical: l("Botanical", "گیاهی"),
  dear: l("Dear", "عزیزم"),
  beloved: l("Beloved,", "عزیزم،"),
  messagePlaceholder: l(
    "Something about you makes ordinary days feel special…",
    "چیزی درباره‌ی تو روزهای معمولی را خاص می‌کند…",
  ),
  sincerely: l("Sincerely,", "با مهر،"),
  secretAdmirer: l("Secret Admirer", "طرفدارِ ناشناس"),

  // Flow
  step1: l("Pick blooms", "انتخاب گل"),
  stepWord: l("Step", "مرحله"),
  step2: l("Arrange", "چیدمان"),
  step3: l("Write a note", "نوشتن یادداشت"),
  step4: l("Send love", "فرستادن عشق"),
  back: l("Back", "بازگشت"),
  continue: l("Continue", "ادامه"),

  // Share stage
  readyToSend: l("Ready to send.", "آماده‌ی فرستادن."),
  optionalParen: l("(optional)", "(اختیاری)"),
  shareBeauty: l("Share a little beauty?", "کمی زیبایی به اشتراک بگذار؟"),
  addPublic: l("Add my bouquet to the public garden", "دسته‌گلم را به باغ عمومی اضافه کن"),
  unlistedPrivacy: l(
    "Leave unchecked to keep your gift unlisted. Only people with its link can open it.",
    "تیک‌نخورده رها کن تا هدیه‌ات فهرست نشود. فقط کسانی که لینکش را دارند می‌توانند بازش کنند.",
  ),
  gardenPrivacy: l(
    "Only your bouquet design is shared in the garden. Your names, message, and gift tag are never shown there. Your personal note stays with your recipient’s separate gift link.",
    "فقط طرح دسته‌گل در باغ به اشتراک گذاشته می‌شود. نام‌ها، پیام و کارت هدیه‌ی تو هرگز آنجا نمایش داده نمی‌شوند. یادداشت شخصی‌ات فقط با لینک هدیه‌ی جداگانه‌ی گیرنده می‌ماند.",
  ),
  createLink: l("Create link", "ساختن لینک"),
  saving: l("Saving…", "در حال ذخیره…"),
  saveFail: l("Could not save your bouquet. Please try again.", "ذخیره‌ی دسته‌گل ممکن نشد. لطفاً دوباره تلاش کنید."),

  // Share / sender page
  saved: l("Saved", "ذخیره شد"),
  readyMakeDay: l("Ready to make their day.", "آماده تا روزشان را بسازی."),
  previewSurprise: l("Preview their surprise", "پیش‌نمایش سورپرایزشان"),

  // Gift reveal
  justForYou: l("Just for you.", "فقط برای تو."),
  openBouquet: l("Open your bouquet", "دسته‌گلت را باز کن"),
  sendBack: l("Send flowers back", "گل‌ها را پس بفرست"),
  forWord: l("For", "برای"),

  // Gift share tools
  copyLink: l("Copy link", "کپی لینک"),
  copied: l("Copied", "کپی شد"),
  qrCode: l("QR code", "کد QR"),
  copyFail: l("Couldn’t copy the gift link. Please try again.", "کپی لینک هدیه ممکن نشد. لطفاً دوباره تلاش کنید."),
  qrFail: l("QR unavailable. Please try again.", "کد QR در دسترس نیست. لطفاً دوباره تلاش کنید."),
  linkCopied: l("Link copied. Ready to share.", "لینک کپی شد. آماده‌ی به اشتراک‌گذاری."),

  // Not found / error
  notFoundTitle: l("We couldn’t find that bouquet", "آن دسته‌گل را پیدا نکردیم"),
  notFoundBody: l("Check your gift link, or make something lovely of your own.", "لینک هدیه‌ات را بررسی کن یا خودت چیز زیبایی بساز."),
  createBouquet: l("Create a bouquet", "یک دسته گل بساز"),
  errorTitle: l("Your gift is taking a moment", "هدیه‌ات کمی زمان می‌برد"),
  errorBody: l("We couldn’t load it right now. Please try again.", "الان نتوانستیم بارگذاری کنیم. لطفاً دوباره تلاش کنید."),
  tryAgain: l("Try again", "تلاش دوباره"),

  // Credits
  madeBy: l("Made by", "ساخته‌شده توسط"),
  credits: l("Credits", "اعتبار"),
  creditsBody: l(
    "Love Garden is a personalized DigiBouquet fork. Original project and flower artwork credit:",
    "باغ عشق یک نسخه‌ی شخصی‌سازی‌شده از DigiBouquet است. اعتبار پروژه‌ی اصلی و طرح گل‌ها:",
  ),
  reusePending: l("Reuse permissions are pending confirmation.", "مجوزهای استفاده در انتظار تأیید است."),

  // Language switcher
  switchTo: l("فارسی", "EN"),
  switchLabel: l("Switch language", "تغییر زبان"),
} as const;

// --- Flower names, meanings, birth months (by id) ---------------------------
export const FLOWER_COPY: Record<number, { name: L; meaning: L; birthMonth: L }> = {
  1: { name: l("Orchid", "ارکیده"), meaning: l("Beauty", "زیبایی"), birthMonth: l("October", "اکتبر") },
  2: { name: l("Tulip", "لاله"), meaning: l("Perfect love", "عشق کامل"), birthMonth: l("April", "آوریل") },
  3: { name: l("Dahlia", "دالیا"), meaning: l("Elegance", "ظرافت"), birthMonth: l("August", "اوت") },
  4: { name: l("Anemone", "آنمون"), meaning: l("Anticipation", "چشم‌انتظاری"), birthMonth: l("September", "سپتامبر") },
  5: { name: l("Carnation", "میخک"), meaning: l("Fascination", "شگفت‌انگیزی"), birthMonth: l("January", "ژانویه") },
  6: { name: l("Zinnia", "زینیا"), meaning: l("Lasting affection", "محبت پایدار"), birthMonth: l("July", "جولای") },
  7: { name: l("Ranunculus", "رانونکولوس"), meaning: l("Radiant charm", "جذابیت درخشان"), birthMonth: l("March", "مارس") },
  8: { name: l("Sunflower", "آفتاب‌گردان"), meaning: l("Adoration", "ستایش"), birthMonth: l("August", "اوت") },
  9: { name: l("Lily", "سوسن"), meaning: l("Purity", "پاکی"), birthMonth: l("May", "مه") },
  10: { name: l("Daisy", "مینای چمنی"), meaning: l("Innocence", "معصومیت"), birthMonth: l("April", "آوریل") },
  11: { name: l("Peony", "پئونی"), meaning: l("Romance", "عاشقانه"), birthMonth: l("May", "مه") },
  12: { name: l("Rose", "رز"), meaning: l("Love and passion", "عشق و شور"), birthMonth: l("June", "ژوئن") },
};

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
export function toFaDigits(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

// Pick a child of a bilingual string, in the active language.
export function pick<T>(value: T | { en: T; fa: T }, lang: Lang): T {
  if (value && typeof value === "object" && "en" in (value as object) && "fa" in (value as object)) {
    return (value as { en: T; fa: T })[lang];
  }
  return value as T;
}

export type { ReactNode };