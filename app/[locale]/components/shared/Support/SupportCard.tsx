import Link from "next/link";

export default function SupportCard({text,icon,href}) {
  return (
    <Link
      key={text}
      href={href}
      className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-xl bg-oceanDepth p-2 text-white transition-colors hover:bg-sky-900 md:h-24 md:w-24"
    >
      {icon}
      <span className="mt-1 text-xs md:text-sm">{text}</span>
    </Link>
  );
}
