"use client";
import React, { useState, useEffect } from "react";
import moment from "moment";
import "moment/locale/fa";
import "moment/locale/ar";
import { toJalaali } from "jalaali-js";
import { useLocale, useTranslations } from "next-intl";
import PolygonIcon from "../../shared/Icons/PolygonIcon";

// نام ماه‌های شمسی
const persianMonths = [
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

const MultiLanguageCalendar: React.FC = () => {
  const t = useTranslations("patient.home.Calendar");
  const locale = useLocale();
  const [currentDate, setCurrentDate] = useState<moment.Moment>(moment());
  const [events, setEvents] = useState<Array<{ id: number; start: string; title?: string }>>([]);
  const [expandedDay, setExpandedDay] = useState<string | null>(null);

  useEffect(() => {
    moment.locale(locale);
  }, [locale]);

  useEffect(() => {
    const mockEvents = [
      { id: 1, start: "2025-07-15T10:30:00Z" },
      { id: 2, start: "2025-07-15T14:00:00Z" },
      { id: 3, start: "2025-07-18T09:15:00Z" },
      { id: 4, start: "2025-07-20T16:45:00Z" },
      { id: 5, start: "2025-07-20T18:30:00Z" },
      { id: 6, start: "2025-07-22T11:00:00Z" },
      { id: 7, start: "2025-07-28T13:00:00Z" },
      { id: 8, start: "2025-07-30T15:00:00Z" }
    ];
    setEvents(mockEvents);
  }, []);

  const nextMonth = () => {
    setCurrentDate(prev => prev.clone().add(1, "month"));
    setExpandedDay(null);
  };

  const prevMonth = () => {
    setCurrentDate(prev => prev.clone().subtract(1, "month"));
    setExpandedDay(null);
  };



  const renderMonthYear = () => {
    let monthYear: string;
    if (locale === "fa") {
      const gYear = currentDate.year();
      const gMonth = currentDate.month() + 1;
      const gDay = currentDate.date();
      const { jy, jm } = toJalaali(gYear, gMonth, gDay);
      monthYear = `${persianMonths[jm - 1]} ${jy}`;
    } else {
      monthYear = currentDate.clone().locale(locale).format("MMMM YYYY");
    }
    return <div className="text-sm font-bold text-gray-800">{monthYear}</div>;
  };

  const generateDays = (): Array<moment.Moment | null> => {
    const startOfMonth = currentDate.clone().startOf("month");
    const daysInMonth = currentDate.daysInMonth();
    const days: Array<moment.Moment | null> = [];

    for (let i = 0; i < startOfMonth.day(); i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(startOfMonth.clone().date(i));

    return days;
  };

  const renderEvents = (day: moment.Moment) => {
    const dayEvents = events.filter(e => moment(e.start).isSame(day, "day"));
    if (!dayEvents.length) return null;
    const [first, ...rest] = dayEvents;

    return (
      <div className="relative mt-auto">
        <div className="mb-1 rounded bg-[#ED893E]/20 px-2 py-1 text-xs text-black">
          {moment(first.start).locale(locale).format("HH:mm")}
        </div>
        {rest.length > 0 && (
          <div
            className="absolute -bottom-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-skyBlue text-xs text-white transition-all hover:scale-110 hover:bg-sky-700 ltr:-right-2 rtl:-left-2"
            onClick={e => {
              e.stopPropagation();
              const key = day.format("YYYY-MM-DD");
              setExpandedDay(prev => (prev === key ? null : key));
            }}
          >
            <span className="leading-none">+{rest.length}</span>
          </div>
        )}
        {expandedDay === day.format("YYYY-MM-DD") && (
          <div className="absolute left-0 right-0 top-full z-10 mt-1 rounded-lg border border-gray-200 bg-white p-2 shadow-lg">
            {rest.map(evt => (
              <div
                key={evt.id}
                className="rounded border-b border-gray-100 bg-[#ED893E]/20 px-2 py-1 text-center text-xs text-black last:border-0"
              >
                {moment(evt.start).locale(locale).format("HH:mm")} {evt.title && `- ${evt.title}`}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const isToday = (day: moment.Moment) =>
    moment().locale(locale).isSame(day, "day");

  const renderDays = () =>
    generateDays().map((day, idx) =>
      day === null ? (
        <React.Fragment key={`empty-${idx}`} />
      ) : (
        <div
          key={day.format("YYYY-MM-DD")}
          className={`flex flex-col rounded-lg border border-gray-200 bg-[#F5F5F5] p-0.5 text-xs transition-all hover:bg-gray-50 hover:shadow-sm ${ isToday(day) ? "bg-[#B7B7B7]" : ""
          }`}
          onClick={() => {
            const key = day.format("YYYY-MM-DD");
            setExpandedDay(prev => (prev === key ? null : key));
          }}
        >
          <div className="mb-1 flex justify-between">
            <span className={`${isToday(day) ? "text-white " : "text-oceanDepth"}`}>
              {locale === "fa"
                ? persianMonths[toJalaali(day.year(), day.month() + 1, day.date()).jm - 1]
                : day.clone().locale(locale).format("dddd")}
            </span>
            <span className={`${isToday(day) ? "text-white" : "text-oceanDepth"}`}>
              {locale === "fa"
                ? toJalaali(day.year(), day.month() + 1, day.date()).jd
                : day.clone().locale(locale).format("D")}
            </span>
          </div>
          {renderEvents(day)}
        </div>
      )
    );

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex items-center justify-between p-1">
        <div>{renderMonthYear()}</div>
        <div className="flex gap-1">
          <button className="rounded-lg bg-oceanDepth p-2 hover:bg-sky-900" onClick={prevMonth}>
            <PolygonIcon className="ltr:rotate-180" />
          </button>
          <button className="rounded-lg bg-oceanDepth p-2 hover:bg-sky-900" onClick={nextMonth}>
            <PolygonIcon className="rtl:rotate-180" />
          </button>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-8 grid-rows-4 gap-2 text-xs">{renderDays()}</div>
    </div>
  );
};

export default MultiLanguageCalendar;
