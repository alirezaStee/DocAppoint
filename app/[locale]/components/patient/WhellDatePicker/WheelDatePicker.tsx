"use client";

import { useState, useEffect, useMemo } from "react";
import jalaali from "jalaali-js";
import WheelPicker from "./WheelPicker";

type DateTimeString = string;
type CalendarType = "gregorian" | "jalaali";

type DateParts = {
  year: string;
  month: string;
  day: string;
  hour: string;
  minute: string;
};

const englishMonthsGregorian = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const persianMonthsJalaali = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

function parseDateTime(
  dateStr: DateTimeString,
  calendar: CalendarType
): DateParts {
  const d = new Date(dateStr);
  if (calendar === "gregorian") {
    return {
      year: d.getFullYear().toString(),
      month: (d.getMonth() + 1).toString().padStart(2, "0"),
      day: d.getDate().toString().padStart(2, "0"),
      hour: d.getHours().toString().padStart(2, "0"),
      minute: d.getMinutes().toString().padStart(2, "0"),
    };
  } else {
    const { jy, jm, jd } = jalaali.toJalaali(d);
    return {
      year: jy.toString(),
      month: jm.toString().padStart(2, "0"),
      day: jd.toString().padStart(2, "0"),
      hour: d.getHours().toString().padStart(2, "0"),
      minute: d.getMinutes().toString().padStart(2, "0"),
    };
  }
}

function datePartsToDate(
  parts: DateParts,
  calendar: CalendarType
): Date | null {
  if (!parts.year || !parts.month || !parts.day) return null;
  if (calendar === "gregorian") {
    return new Date(
      parseInt(parts.year, 10),
      parseInt(parts.month, 10) - 1,
      parseInt(parts.day, 10),
      parseInt(parts.hour, 10) || 0,
      parseInt(parts.minute, 10) || 0
    );
  } else {
    const { gy, gm, gd } = jalaali.toGregorian(
      parseInt(parts.year, 10),
      parseInt(parts.month, 10),
      parseInt(parts.day, 10)
    );
    return new Date(
      gy,
      gm - 1,
      gd,
      parseInt(parts.hour, 10) || 0,
      parseInt(parts.minute, 10) || 0
    );
  }
}

function filterOptionsByPrevious(
  dates: DateTimeString[],
  calendar: CalendarType,
  filters: Partial<DateParts>
) {
  return dates.filter((dateStr) => {
    const d = parseDateTime(dateStr, calendar);
    for (const key in filters) {
      const k = key as keyof DateParts;
      if (filters[k] && d[k] !== filters[k]) return false;
    }
    return true;
  });
}

type Props = {
  dates: DateTimeString[];
  calendar?: CalendarType;
  onChange?: (selectedDateISO: string) => void;
};

export default function WheelDateTimePicker({
  dates,
  calendar = "gregorian",
  onChange,
}: Props) {
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedDay, setSelectedDay] = useState("");

  // فقط برای میلادی جدا می‌کنیم ساعت:دقیقه و AM/PM
  const [selectedHourMinute, setSelectedHourMinute] = useState("");
  const [selectedAMPM, setSelectedAMPM] = useState("AM"); // فقط برای میلادی

  // سال‌ها
  const years = useMemo(() => {
    return Array.from(
      new Set(dates.map((d) => parseDateTime(d, calendar).year))
    ).sort();
  }, [dates, calendar]);

  // ماه‌ها محدود به سال انتخابی
  const months = useMemo(() => {
    if (!selectedYear) return [];
    const filtered = filterOptionsByPrevious(dates, calendar, {
      year: selectedYear,
    });
    return Array.from(
      new Set(filtered.map((d) => parseDateTime(d, calendar).month))
    ).sort();
  }, [dates, calendar, selectedYear]);

  // روزها محدود به سال و ماه
  const days = useMemo(() => {
    if (!selectedYear || !selectedMonth) return [];
    const filtered = filterOptionsByPrevious(dates, calendar, {
      year: selectedYear,
      month: selectedMonth,
    });
    return Array.from(
      new Set(filtered.map((d) => parseDateTime(d, calendar).day))
    ).sort();
  }, [dates, calendar, selectedYear, selectedMonth]);

  // گزینه‌های زمان برای جلالی (فقط ساعت:دقیقه)
  const timeOptionsJalaali = useMemo(() => {
    if (calendar !== "jalaali") return [];
    if (!selectedYear || !selectedMonth || !selectedDay) return [];

    const filtered = filterOptionsByPrevious(dates, calendar, {
      year: selectedYear,
      month: selectedMonth,
      day: selectedDay,
    });
    const timesSet = new Set(
      filtered.map((d) => {
        const { hour, minute } = parseDateTime(d, calendar);
        return `${hour}:${minute}`;
      })
    );
    return Array.from(timesSet).sort();
  }, [dates, calendar, selectedYear, selectedMonth, selectedDay]);

  // گزینه‌های ساعت:دقیقه برای میلادی با فیلتر AM/PM
  const timeOptionsHourMinute = useMemo(() => {
    if (calendar !== "gregorian") return [];
    if (!selectedYear || !selectedMonth || !selectedDay) return [];

    const filtered = filterOptionsByPrevious(dates, calendar, {
      year: selectedYear,
      month: selectedMonth,
      day: selectedDay,
    });

    const timesSet = new Set<string>();
    filtered.forEach((dateStr) => {
      const { hour, minute } = parseDateTime(dateStr, calendar);
      let hourNum = parseInt(hour, 10);

      // فیلتر بر اساس AM/PM
      if (selectedAMPM === "AM" && !(hourNum >= 0 && hourNum < 12)) return;
      if (selectedAMPM === "PM" && !(hourNum >= 12 && hourNum < 24)) return;

      hourNum = hourNum % 12;
      if (hourNum === 0) hourNum = 12;

      const hourStr = hourNum.toString().padStart(2, "0");
      timesSet.add(`${hourStr}:${minute}`);
    });

    return Array.from(timesSet).sort((a, b) => {
      const [hA, mA] = a.split(":").map(Number);
      const [hB, mB] = b.split(":").map(Number);

      if (hA !== hB) return hA - hB;
      return mA - mB;
    });
  }, [dates, calendar, selectedYear, selectedMonth, selectedDay, selectedAMPM]);

  // مقداردهی اولیه انتخاب‌ها
  useEffect(() => {
    if (years.length && !selectedYear) setSelectedYear(years[0]);
  }, [years, selectedYear]);

  useEffect(() => {
    if (months.length && !months.includes(selectedMonth))
      setSelectedMonth(months[0]);
  }, [months, selectedMonth]);

  useEffect(() => {
    if (days.length && !days.includes(selectedDay)) setSelectedDay(days[0]);
  }, [days, selectedDay]);

  useEffect(() => {
    if (calendar === "gregorian") {
      if (
        timeOptionsHourMinute.length &&
        !timeOptionsHourMinute.includes(selectedHourMinute)
      ) {
        setSelectedHourMinute(timeOptionsHourMinute[0]);
      }
      if (!selectedAMPM) setSelectedAMPM("AM");
    } else {
      if (
        timeOptionsJalaali.length &&
        !timeOptionsJalaali.includes(selectedHourMinute)
      ) {
        setSelectedHourMinute(timeOptionsJalaali[0]);
      }
    }
  }, [timeOptionsHourMinute, timeOptionsJalaali, selectedHourMinute, calendar]);

  // وقتی selectedAMPM تغییر کنه، ساعت:دقیقه رو چک و تنظیم می‌کنیم
  useEffect(() => {
    if (calendar !== "gregorian") return;
    if (
      timeOptionsHourMinute.length &&
      !timeOptionsHourMinute.includes(selectedHourMinute)
    ) {
      setSelectedHourMinute(timeOptionsHourMinute[0]);
    }
  }, [selectedAMPM, timeOptionsHourMinute]);

  // وقتی هر انتخاب تغییر کرد، مقدار نهایی ISO رو محاسبه و ارسال کن
  useEffect(() => {
    if (!selectedYear || !selectedMonth || !selectedDay || !selectedHourMinute)
      return;

    if (calendar === "gregorian") {
      const [hourStr, minuteStr] = selectedHourMinute.split(":");
      let hour12 = parseInt(hourStr, 10);
      let hour24 = hour12;

      if (selectedAMPM === "AM") {
        if (hour12 === 12) hour24 = 0;
      } else {
        if (hour12 !== 12) hour24 = hour12 + 12;
      }

      const date = datePartsToDate(
        {
          year: selectedYear,
          month: selectedMonth,
          day: selectedDay,
          hour: hour24.toString().padStart(2, "0"),
          minute: minuteStr,
        },
        calendar
      );

      if (date && onChange) {
        onChange(date.toISOString());
      }
    } else {
      // جلالی ساعت 24 ساعته هست
      const [hourStr, minuteStr] = selectedHourMinute.split(":");
      const date = datePartsToDate(
        {
          year: selectedYear,
          month: selectedMonth,
          day: selectedDay,
          hour: hourStr,
          minute: minuteStr,
        },
        calendar
      );
      if (date && onChange) {
        onChange(date.toISOString());
      }
    }
  }, [
    selectedYear,
    selectedMonth,
    selectedDay,
    selectedHourMinute,
    selectedAMPM,
    calendar,
    onChange,
  ]);

  const amPmOptions = useMemo(() => {
    if (calendar !== "gregorian") return [];

    const filtered = filterOptionsByPrevious(dates, calendar, {
      year: selectedYear,
      month: selectedMonth,
      day: selectedDay,
    });

    const hasAM = filtered.some((dateStr) => {
      const { hour } = parseDateTime(dateStr, calendar);
      const hourNum = parseInt(hour, 10);
      return hourNum >= 0 && hourNum < 12;
    });

    const hasPM = filtered.some((dateStr) => {
      const { hour } = parseDateTime(dateStr, calendar);
      const hourNum = parseInt(hour, 10);
      return hourNum >= 12 && hourNum < 24;
    });

    const options: any = [];
    if (hasAM) options.push("AM");
    if (hasPM) options.push("PM");
    return options;
  }, [dates, calendar, selectedYear, selectedMonth, selectedDay]);
  useEffect(() => {
    if (calendar !== "gregorian") return;
    if (!amPmOptions.includes(selectedAMPM)) {
      setSelectedAMPM(amPmOptions[0] || "AM"); // یا خالی اگر هیچ کدوم نبود
    }
  }, [selectedAMPM, amPmOptions, calendar]);

  return (
    <div className="flex !w-full">
      {/* روز */}
      <WheelPicker
        options={days}
        selected={selectedDay}
        onSelectAction={setSelectedDay}
        labelFormatter={(d) => d}
      />

      {/* ماه */}
      <WheelPicker
        options={months}
        selected={selectedMonth}
        onSelectAction={setSelectedMonth}
        labelFormatter={(m) => {
          const monthIndex = parseInt(m, 10) - 1;
          if (calendar === "jalaali") {
            return persianMonthsJalaali[monthIndex] || m;
          }
          return englishMonthsGregorian[monthIndex] || m;
        }}
      />

      {/* سال */}
      <WheelPicker
        options={years}
        selected={selectedYear}
        onSelectAction={setSelectedYear}
      />

      {calendar === "gregorian" ? (
        <>
          {/* ساعت:دقیقه */}
          <WheelPicker
            options={timeOptionsHourMinute}
            selected={selectedHourMinute}
            onSelectAction={setSelectedHourMinute}
            labelFormatter={(t) => t}
          />

          {/* AM/PM جدا */}
          <WheelPicker
            options={amPmOptions}
            selected={selectedAMPM}
            onSelectAction={setSelectedAMPM}
          />
        </>
      ) : (
        // جلالی فقط یک WheelPicker زمان داره
        <WheelPicker
          options={timeOptionsJalaali}
          selected={selectedHourMinute}
          onSelectAction={setSelectedHourMinute}
          labelFormatter={(t) => t}
        />
      )}
    </div>
  );
}
