export const toFarsiNumber = (n: number | string): string => {
  if (n === null || n === undefined) {
    return "";
  }

  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return n.toString().replace(/\d/g, (digit) => farsiDigits[Number(digit)]);
};

export const convertFarsiDigitsToEnglish = (value: string) => {
  const persianDigitsMap: { [key: string]: string } = {
    "۰": "0",
    "۱": "1",
    "۲": "2",
    "۳": "3",
    "۴": "4",
    "۵": "5",
    "۶": "6",
    "۷": "7",
    "۸": "8",
    "۹": "9",
  };
  return value.replace(/[۰-۹]/g, (digit) => persianDigitsMap[digit]);
};

export function addSeparator(
  value: number | string,
  separator: string
): string {
  const numberString =
    typeof value === "number"
      ? value.toString()
      : typeof value === "string" && /^\d+$/.test(value)
      ? value
      : null;

  if (!numberString) return "";

  return numberString.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

/**
 * نمایش زمان باقیمانده تا تاریخ هدف به صورت ترکیب روز و ساعت
 * @param targetDate - تاریخ هدف (رشته یا شیء Date)
 * @param maxDays - حداکثر روزهای مجاز برای نمایش (پیش‌فرض ۳ روز)
 * @returns رشته فرمت‌شده (مانند "1 روز و 5 ساعت") یا null اگر تاریخ خارج از محدوده باشد
 */
export function formatRemainingTime(
  targetDate: Date | string,
  locale: "fa" | "ar" | "en"
): string | null {
  // تبدیل به شیء Date در صورت دریافت رشته
  const target =
    typeof targetDate === "string" ? new Date(targetDate) : targetDate;

  // بررسی معتبر بودن تاریخ
  if (isNaN(target.getTime())) {
    throw new Error("تاریخ نامعتبر است");
  }

  const now = new Date();
  const diffMs = target.getTime() - now.getTime();

  // بررسی گذشته بودن تاریخ
  if (diffMs < 0) return null;

  // محاسبه روز و ساعت باقیمانده
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(
    (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );

  // فرمت‌دهی خروجی
  if (diffDays > 0) {
    if (locale == "fa") {
      return `${diffDays} روز و ${diffHours} ساعت تا ویزیت`;
    } else if (locale == "ar") {
      return `${diffDays} يوم و ${diffHours} ساعات حتى الزيارة`;
    } else {
      return ` ${diffDays} day ${diffHours} hours until the visit`;
    }
  } else {
    if (locale == "fa") {
      return `${diffHours} ساعت تا ویزیت`;
    } else if (locale == "ar") {
      return `${diffHours} ساعات حتى الزيارة`;
    } else {
      return ` ${diffHours} hours until the visit`;
    }
  }
}

export function formatIsoDateByLocale(
  input: string | Date,
  opts: { locale?: "en" | "fa" | "ar"; timeZone?: string } = {}
): string {
  const locale = opts.locale || "en";
  const timeZone = opts.timeZone || "UTC";

  const date: Date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) {
    return ""
  }

  if (locale === "fa") {
    // Persian (Jalali) calendar format YYYY/MM/DD
    const parts = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(date);

    const year = parts.find(p => p.type === "year")?.value;
    const month = parts.find(p => p.type === "month")?.value;
    const day = parts.find(p => p.type === "day")?.value;

    return `${year}/${month}/${day}`;
  }

  if (locale === "ar") {
    // Arabic format with Islamic calendar
    return new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
      timeZone,
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  }

  // English format: "Month DD, YYYY"
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}