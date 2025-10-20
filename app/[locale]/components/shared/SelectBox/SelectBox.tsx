// components/CustomSelect.tsx
import React, { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";

type Option = { label: string; value: string };

type CustomSelectProps = {
  options: Option[];
  value: string;
  onChange: (value: any) => void;
  disable?: boolean;
  varient?: "white" | "blue";
};

export default function SelectBox({
  options,
  value,
  onChange,
  disable = false,
  varient = "blue",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        open &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onClickOutside);
    return () => window.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  // پیدا کردن لیبل بر اساس مقدار
  const selectedLabel =
    options.find((opt) => opt.value === value)?.label ||
    (options.length > 0 ? options[0].label : "—");

  return (
    <div ref={containerRef} className="relative inline-block w-full text-left">
      <button
        type="button"
        disabled={disable}
        onClick={() => {
          if (!disable) setOpen((o) => !o);
        }}
        className={`flex w-full items-center justify-between rounded-lg border
           ${
             disable
               ? "cursor-not-allowed bg-gray-50 text-gray-400"
               : `cursor-pointer  ${
                   varient == "blue"
                     ? "bg-skyBlue text-white hover:shadow-md"
                     : " border-gray-300 text-gray-400"
                 } `
           }
           ${
             varient == "blue"
               ? "px-3 py-1.5 focus:ring-4 focus:ring-sky-200"
               : "px-1 py-2 focus:outline-none"
           } text-base transition  `}
      >
        <span>{selectedLabel}</span>
        <svg
          width="19"
          height="10"
          viewBox="0 0 19 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-5 transform transition-transform duration-200 ${
            open && !disable ? "rotate-180" : ""
          } ${ varient == "blue"
          ? ""
          : "text-oceanDepth"}`}
        >
          <path
            d="M1.8125 1.69434L9.049 8.37858C9.31664 8.62579 9.72774 8.63103 10.0016 8.39072L17.6328 1.69434"
            stroke="currentColor"
            strokeWidth="1.89844"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open && !disable && (
        <ul
          className="scrollbar-hide absolute top-full z-[999999] mt-1 max-h-60 w-full overflow-auto
                     rounded-2xl bg-white shadow-lg ring-1 ring-black ring-opacity-5"
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`flex cursor-pointer flex-col gap-y-1 border-b-2 px-3 py-1.5 text-right transition-colors last:border-b-0
                 ${opt.value === value ? "font-semibold" : "font-normal"}
                 hover:bg-skyBlue hover:text-white`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
