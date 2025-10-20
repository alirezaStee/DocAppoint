import { useTranslations } from "use-intl";

interface CountDownProps {
  initialCount: number;
  counter: number;
  strokeWidth?: number;
}

const CountDown: React.FC<CountDownProps> = ({
  initialCount,
  counter,
  strokeWidth,
}) => {
  const present = (counter / initialCount / 2) * 100;
 const t = useTranslations("components.shared");
  return (
    <>
      <div className="relative h-24 w-44 overflow-hidden">
        {" "}
        <div className="relative size-40">
          <svg
            className="size-full -rotate-180 "
            viewBox="0 0 36 36"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className="stroke-current text-oceanDepth"
              strokeWidth={strokeWidth}
              strokeDasharray="50 100"
              strokeLinecap="round"
            ></circle>

            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className={`stroke-current transition-all ease-linear duration-1000 text-mintGreen ${
                present == 0 ? "hidden" : ""
              }`}
              strokeWidth={strokeWidth}
              strokeDasharray={`${present} 100`}
              strokeLinecap="round"
            ></circle>
          </svg>

          <div className="absolute rtl:start-1/2  top-12 translate-x-1/2 transform text-center">
            <span className="text-base  font-bold text-mintGreen">
              {counter} {t("countDown.title")}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default CountDown;
