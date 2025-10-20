import { useEffect, useState } from "react";

export default function ToggleSwitch({
  onChange,
  items,
}: {
  onChange: (val: string) => void;
  items: {
    value: string;
    lable: string;
    default?: boolean;
  }[];
}) {
  const findDefalt = items.find((i) => i.default) || items[0];
  const findSecode = items.find((i) => !i.default) || items[1];
  const [toggle, setToggle] = useState(findDefalt?.value);
  return (
    <div className=" col-span-2 md:col-span-1">
      <div className="flex items-center justify-center gap-2 md:gap-3">
        <span
          className={`cursor-pointer text-sm md:text-base ${
            toggle === findDefalt?.value ?  "text-gray-400": "text-oceanDepth"
          }`}
          onClick={() => {
            setToggle(findSecode?.value);
            onChange(findSecode?.value);
          }}
        >
          {findDefalt?.lable}
        </span>

        <div
          className="relative h-3 w-12 cursor-pointer rounded-full bg-gray-100 md:h-2 md:w-10"
          onClick={() => {
            const newType =
              toggle === findSecode?.value
                ? findDefalt?.value
                : findSecode?.value;
            setToggle(newType);
            onChange(newType);
          }}
        >
          <div
            className={`absolute -top-1/4 left-0 h-4 w-4 rounded-full bg-oceanDepth shadow-md transition-all duration-300 md:-top-1/3 md:h-3 md:w-3 ${
              toggle === findSecode?.value ? "rtl:translate-x-8 ltr:translate-x-0" : "rtl:translate-x-0 ltr:translate-x-8"
            }`}
          ></div>
        </div>

        <button
          className={`cursor-pointer text-sm md:text-base ${
            toggle === findSecode?.value ?  "text-gray-400": "text-oceanDepth"
          }`}
          onClick={() => {
            setToggle(findDefalt?.value);
            onChange(findDefalt?.value);
          }}
       
        >
          {findSecode?.lable}
        </button>
      </div>
    </div>
  );
}
