

import { useEffect, useRef } from "react";

type Props = {
  options: string[];
  selected: string;
  onSelectAction: (value: string) => void;
  labelFormatter?: (value: string) => string;
};

const ITEM_HEIGHT = 40;
const VISIBLE_ITEMS = 3;

export default function WheelPicker({
  options,
  selected,
  onSelectAction,
  labelFormatter,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const index = options.indexOf(selected);
    if (containerRef.current && index >= 0) {
      containerRef.current.scrollTo({
        top: index * ITEM_HEIGHT,
        behavior: "auto",
      });
    }
  }, [selected, options]);

  const handleScroll = () => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      if (!containerRef.current) return;

      const scrollTop = containerRef.current.scrollTop;
      
      const index = Math.round(scrollTop / ITEM_HEIGHT) 
      console.log(index)
      const newValue = options[index];

      containerRef.current.scrollTo({
        top: index * ITEM_HEIGHT,
        behavior: "smooth",
      });

      if (newValue) {
        onSelectAction(newValue);
      }
    }, 40);
  };

  const containerHeight = VISIBLE_ITEMS * ITEM_HEIGHT;
  const padding = ((VISIBLE_ITEMS - 1) / 2) * ITEM_HEIGHT;

  return (
    <div className="relative w-full" style={{ height: containerHeight }}>
      {/* لایه آبی وسط بدون border */}
      <div
        className="pointer-events-none absolute left-0 right-0 z-10 h-[40px] bg-skyBlue"
        style={{
          top: padding,
        }}
      />

      {/* لیست اسکرولی */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="relative h-full w-full overflow-y-scroll no-scrollbar"
        style={{
          scrollSnapType: "y mandatory",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
        }}
      >
        <div
          style={{ paddingTop: padding, paddingBottom: padding }}
          className="flex flex-col"
        >
          {options.map((opt, index) => (
            <div
              key={opt}
              style={{
                height: ITEM_HEIGHT,
                scrollSnapAlign: "center",
              }}
              className={`flex cursor-pointer select-none items-center justify-center text-sm  transition-colors z-50 duration-200
              ${opt === selected ? "text-white  " : "text-stoneGray"}`}
              onClick={() => {
                if (containerRef.current) {
                  containerRef.current.scrollTo({
                    top: index * ITEM_HEIGHT,
                    behavior: "smooth",
                  });
                }
              }}
            >
              {labelFormatter ? labelFormatter(opt) : opt}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

