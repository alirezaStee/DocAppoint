"use client";
import React, { useState, useEffect } from "react";
import moment from "moment";
import "moment/locale/fa";
import "moment/locale/ar";
import { useLocale, useTranslations } from "next-intl";
import PolygonIcon from "../../shared/Icons/PolygonIcon";
import jMoment from "moment-jalaali";

jMoment.loadPersian({ dialect: "persian-modern", usePersianDigits: false });

const MultiLanguageCalendar: React.FC = () => {
  const t = useTranslations("patient.home.Calendar");
  const locale = useLocale();
  const [currentDate, setCurrentDate] = useState(moment());
  const [events, setEvents] = useState<
    Array<{ id: number; start: string; title?: string }>
  >([]);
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
      { id: 8, start: "2025-07-30T15:00:00Z" },
    ];
    setEvents(mockEvents);
  }, []);

  const nextMonth = () => {
    setCurrentDate((prev) => prev.clone().add(1, "month"));
    setExpandedDay(null);
  };

  const prevMonth = () => {
    setCurrentDate((prev) => prev.clone().subtract(1, "month"));
    setExpandedDay(null);
  };

  const getWeekdays = () => {
    return [...Array(7)].map((_, i) =>
      moment().locale(locale).weekday(i).format("dddd")
    );
  };

  const renderMonthYear = () => {
    // choose Persian (jalaali) vs Gregorian based on locale
    const fmt = locale === "fa" ? "jMMMM jYYYY" : "MMMM YYYY";
    // use jMoment for fa, moment otherwise
    const m = locale === "fa" ? jMoment(currentDate) : moment(currentDate);
    const monthYear = m.locale(locale).format(fmt);
    return <div className="text-sm font-bold text-gray-800">{monthYear}</div>;
  };

  const generateDays = () => {
    const startOfMonth = currentDate.clone().startOf("month");
    const daysInMonth = currentDate.daysInMonth();
    const days: Array<moment.Moment | null> = [];

    for (let i = 0; i < startOfMonth.day(); i++) {
      days.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(startOfMonth.clone().date(i));
    }

    return days;
  };

  const renderEvents = (day: moment.Moment) => {
    const dayEvents = events.filter((e) => moment(e.start).isSame(day, "day"));
    if (!dayEvents.length) return null;

    const [firstEvent, ...additional] = dayEvents;
    return (
      <div className="relative mt-auto">
        <div className="mb-1 rounded bg-[#ED893E]/20 px-2 py-1 text-xs text-black">
          {moment(firstEvent.start).locale(locale).format("HH:mm")}
        </div>
        {additional.length > 0 && (
          <div
            className="absolute -bottom-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-skyBlue text-xs text-white transition-all hover:scale-110 hover:bg-sky-700 ltr:-right-2 rtl:-left-2"
            onClick={(e) => {
              e.stopPropagation();
              const key = day.format("YYYY-MM-DD");
              setExpandedDay((prev) => (prev === key ? null : key));
            }}
          >
            <span className="leading-none">+{additional.length}</span>
          </div>
        )}

        {expandedDay === day.format("YYYY-MM-DD") && (
          <div className="absolute left-0 right-0 top-full z-10 mt-1 rounded-lg border border-gray-200 bg-white p-2 shadow-lg">
            {additional.map((event) => (
              <div
                key={event.id}
                className="rounded border-b border-gray-100 bg-[#ED893E]/20 px-2 py-1 text-center text-xs text-black last:border-0"
              >
                {moment(event.start).locale(locale).format("HH:mm")}{" "}
                {event.title && `- ${event.title}`}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const isToday = (day: moment.Moment) =>
    moment().locale(locale).isSame(day, "day");

  const renderDays = () => {
    const days = generateDays();
    return days.map((day, idx) => {
      if (day === null) {
        return <React.Fragment key={`empty-${idx}`} />;
      }
      const key = `calendar_day_${day.format("YYYY-MM-DD")}`;
      return (
        <div
          key={key}
          className={`flex flex-col rounded-lg border border-gray-200 bg-[#F5F5F5] p-0.5 text-xs transition-all hover:bg-gray-50 hover:shadow-sm ${
            isToday(day) ? "!bg-[#B7B7B7]" : ""
          }`}
          onClick={() => {
            const k = day.format("YYYY-MM-DD");
            setExpandedDay((prev) => (prev === k ? null : k));
          }}
        >
          <div className="mb-1 flex justify-between">
            <span
              className={`${isToday(day) ? "text-white" : "text-oceanDepth"}`}
            >
              {day.clone().locale(locale).format("dddd")}
            </span>
            <span
              className={`${isToday(day) ? "text-white" : "text-oceanDepth"}`}
            >
              {day.clone().locale(locale).format("D")}
            </span>
          </div>
          {renderEvents(day)}
        </div>
      );
    });
  };

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex items-center justify-between p-1">
        <div className="text-center">{renderMonthYear()}</div>
        <div className="flex gap-1">
          <button
            className="rounded-lg bg-oceanDepth p-2 hover:bg-sky-900"
            onClick={prevMonth}
          >
            <PolygonIcon className="ltr:rotate-180" />
          </button>
          <button
            className="rounded-lg bg-oceanDepth p-2 hover:bg-sky-900"
            onClick={nextMonth}
          >
            <PolygonIcon className="rtl:rotate-180" />
          </button>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-8 grid-rows-4 gap-2 text-xs">
        {renderDays()}
      </div>
    </div>
  );
};

export default MultiLanguageCalendar;
