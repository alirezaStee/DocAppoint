import { useState, useMemo, useEffect } from "react";
import { StaticTimePicker } from "@mui/x-date-pickers/StaticTimePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import DatePicker, { Calendar } from "react-multi-date-picker";
import type { Value } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import arabic from "react-date-object/locales/arabic_ar";
import english from "react-date-object/locales/gregorian_en";
import gregorian from "react-date-object/calendars/gregorian";
import { format, parseISO, setHours, setMinutes, isValid } from "date-fns";
import { faIR, arSA, enUS } from "date-fns/locale";

interface Props {
  availableSlots: string[]; // Format: ['2025-06-20T15:30:00Z', '2025-06-20T16:00:00Z']
  language: "fa" | "en" | "ar";
}

const DoctorAppointment = ({ availableSlots, language }: Props) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // تبدیل اسلات‌های موجود به ساختار قابل استفاده
  const { availableDates, availableTimes } = useMemo(() => {
    const dates = new Set<string>();
    const timesMap: Record<string, string[]> = {};

    availableSlots.forEach((slot) => {
      try {
        const dateObj = parseISO(slot);
        if (!isValid(dateObj)) {
          console.warn("Invalid date string:", slot);
          return;
        }

        const dateKey = format(dateObj, "yyyy-MM-dd");
        const timeKey = format(dateObj, "HH:mm");

        dates.add(dateKey);

        if (!timesMap[dateKey]) {
          timesMap[dateKey] = [];
        }

        if (!timesMap[dateKey].includes(timeKey)) {
          timesMap[dateKey].push(timeKey);
        }
      } catch (e) {
        console.error("Error parsing date:", slot, e);
      }
    });

    // مرتب‌سازی زمان‌ها برای هر تاریخ
    Object.keys(timesMap).forEach((date) => {
      timesMap[date].sort();
    });

    // مرتب‌سازی تاریخ‌ها
    const sortedDates = Array.from(dates).sort();

    return {
      availableDates: sortedDates,
      availableTimes: timesMap,
    };
  }, [availableSlots]);

  // تنظیم اولین تاریخ و زمان موجود به عنوان پیش‌فرض
  useEffect(() => {
    if (availableDates.length > 0 && !selectedDate) {
      const firstDate = availableDates[0];
      const [year, month, day] = firstDate.split("-").map(Number);
      const dateObj = new Date(year, month - 1, day);

      if (isValid(dateObj)) {
        setSelectedDate(dateObj);

        // تنظیم اولین زمان موجود برای این تاریخ
        const timesForDate = availableTimes[firstDate];
        if (timesForDate && timesForDate.length > 0) {
          setSelectedTime(timesForDate[0]);
        }
      }
    }
  }, [availableDates, availableTimes, selectedDate]);

  // پیکربندی تقویم بر اساس زبان
  const getCalendarConfig = () => {
    switch (language) {
      case "fa":
        return {
          calendar: persian,
          locale: persian_fa,
          weekDays: ["ش", "ی", "د", "س", "چ", "پ", "ج"],
        };
      case "ar":
        return {
          calendar: gregorian,
          locale: arabic,
          weekDays: ["ح", "ن", "ث", "ر", "خ", "ج", "س"],
        };
      default:
        return {
          calendar: gregorian,
          locale: english,
          weekDays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
        };
    }
  };

  // تنظیم لوکال برای انتخابگر زمان
  const getDateFnsLocale = () => {
    switch (language) {
      case "fa":
        return faIR;
      case "ar":
        return arSA;
      default:
        return enUS;
    }
  };

  // مدیریت تغییر تاریخ
  const handleDateChange = (date: any) => {
    if (!date) {
      setSelectedDate(null);
      setSelectedTime(null);
      return;
    }

    const dateObj = date.toDate();
    if (!isValid(dateObj)) return;

    setSelectedDate(dateObj);

    // تنظیم اولین زمان موجود برای تاریخ جدید
    const dateStr = format(dateObj, "yyyy-MM-dd");
    const timesForDate = availableTimes[dateStr];
    if (timesForDate && timesForDate.length > 0) {
      setSelectedTime(timesForDate[0]);
    } else {
      setSelectedTime(null);
    }
  };

  // مدیریت تغییر زمان
  const handleTimeChange = (time: Date | null) => {
    if (!time) {
      setSelectedTime(null);
      return;
    }

    const timeStr = format(time, "HH:mm");
    setSelectedTime(timeStr);
  };

  // فرمت‌دهی تاریخ انتخابی
  const formatSelectedDate = () => {
    if (!selectedDate) return "";

    if (!isValid(selectedDate)) return "";

    return new Intl.DateTimeFormat(
      language === "fa" ? "fa-IR" : language === "ar" ? "ar-SA" : "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long",
      }
    ).format(selectedDate);
  };

  const { calendar, locale, weekDays } = getCalendarConfig();
  const dateFnsLocale = getDateFnsLocale();
  const dateStr = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";

  const availableHoursForDate = dateStr ? availableTimes[dateStr] || [] : [];

  // ایجاد لیست تاریخ‌های موجود برای تقویم
  const onlyAvailableDates = useMemo(() => {
    return availableDates
      .map((date) => {
        const [year, month, day] = date.split("-").map(Number);
        const dateObj = new Date(year, month - 1, day);
        return isValid(dateObj) ? dateObj : null;
      })
      .filter(Boolean) as Date[];
  }, [availableDates]);

  // ایجاد شیء Date از زمان انتخاب شده برای TimePicker
  const getTimePickerValue = () => {
    if (!selectedTime || !selectedDate) return null;

    try {
      const [hours, minutes] = selectedTime.split(":").map(Number);
      const timeDate = new Date(selectedDate);
      timeDate.setHours(hours, minutes, 0, 0);
      return timeDate;
    } catch (e) {
      console.error("Error creating time value:", e);
      return null;
    }
  };

  return (
    <>
      <div className="rounded-lg bg-yellow-50 p-4 shadow-md col-span-4">
        <Calendar
          value={selectedDate}
          onChange={handleDateChange}
          calendar={calendar}
          locale={locale}
          format="YYYY-MM-DD"
          weekDays={weekDays}
          className={`rmdp-${language} ${
            language === "ar" ? "text-right" : "text-left"
          }`}
        />
      </div>

      {/* بخش انتخاب زمان */}
      <div className="rounded-lg w-full  bg-red-50 shadow-md col-span-4">
        <LocalizationProvider
          dateAdapter={AdapterDateFns}
          adapterLocale={dateFnsLocale}
        >
          <StaticTimePicker
            value={getTimePickerValue()}
            onChange={handleTimeChange}
            disabled={!selectedDate}
            shouldDisableTime={(timeValue, view) => {
              if (!timeValue || (view !== "hours" && view !== "minutes"))
                return false;

              const timeStr = format(timeValue, "HH:mm");
              return !availableHoursForDate.includes(timeStr);
            }}
            ampm={false}
          />
        </LocalizationProvider>
      </div>
    </>
  );
};

export default DoctorAppointment;
