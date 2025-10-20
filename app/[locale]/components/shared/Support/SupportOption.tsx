import Link from "next/link";

export default function SupportOption({ text, href }) {
  return (
    <Link
      href={href}
      className="flex cursor-pointer items-center justify-between rounded-xl bg-mintGreen p-3 transition-colors hover:bg-green-500 md:p-4"
    >
      <span className="text-sm text-white md:text-base">{text}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className=" h-5 w-5 text-white transition ltr:scale-x-[-1] group-hover:text-goldenSun group-disabled:text-white md:h-6 md:w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </Link>
  );
}
