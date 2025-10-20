"use client";
// components/ui/Accordion.tsx
import { useEffect, useState } from "react";

interface AccordionItem {
  label: string;
  content: React.ReactNode;
  id?: string;
}

const variantClasses = {
  white: "bg-white  text-black border",
  oceanDepth: "bg-oceanDepth  text-white",
};

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenFirst?: boolean;
  variant?: string;
}

export default function Accordion({
  items,
  allowMultiple = false,
  defaultOpenFirst = false,
  variant="oceanDepth"
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<number[]>([]);

  useEffect(() => {
    if (defaultOpenFirst && items.length > 0) {
      setOpenItems([0]);
    }
  }, [defaultOpenFirst]);

  const toggleItem = (index: number) => {
    setOpenItems((prev) => {
      if (allowMultiple) {
        return prev.includes(index)
          ? prev.filter((item) => item !== index)
          : [...prev, index];
      } else {
        return prev.includes(index) ? [] : [index];
      }
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-y-3">
      {items.map((item, index) => (
        <div key={index} className="">
          <button
            className={`flex w-full items-center justify-between ${variantClasses[variant]} p-2   text-left text-sm  transition-all  ${
              openItems.includes(index) ? "rounded-t-2xl" : "rounded-2xl"
            }`}
            onClick={() => toggleItem(index)}
            aria-expanded={openItems.includes(index)}
          >
            <span>{item.label}</span>
            <svg
              className={`h-5 w-5 transition-transform duration-300 ${
                openItems.includes(index) ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          <div
            className={`grid overflow-hidden rounded-b-2xl border border-t-0 transition-all duration-300 ease-in-out ${
              openItems.includes(index)
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="max-h-96 overflow-auto">
              <div className=" pt-2 text-gray-600 col-span-1">{item.content}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
