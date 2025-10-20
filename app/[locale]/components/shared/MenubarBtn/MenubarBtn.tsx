import Link from "next/link";
import React from "react";

interface MenubarBtnProps {
  label?: string;
  href: string;
  Svg: React.ReactNode;
  pathname: string; // دریافت pathname از Props
  className?:string
}

const MenubarBtn: React.FC<MenubarBtnProps> = ({
  label,
  href,
  Svg,
  pathname,
  className
}) => {
  const isActive = pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`group inline-flex flex-col items-center justify-center px-5 hover:bg-gray-50 lg:flex lg:flex-row lg:items-center lg:justify-center lg:rounded-lg rtl:lg:rounded-l-none ltr:lg:rounded-r-none lg:p-2 lg:hover:bg-white ${className} ${
        isActive ? "bg-white" : ""
      }`}
    >
      <span
        className={`mb-1 flex h-5 w-5 items-center justify-center group-hover:text-[#215B86] lg:h-10 lg:w-10 lg:flex-shrink-0 ${
          isActive ? "text-[#215B86]" : "text-white"
        }`}
      >
        {Svg}
      </span>
      <span
        className={`text-nowrap text-xs group-hover:text-[#215B86] lg:ms-3 lg:flex-1 lg:whitespace-nowrap lg:text-lg ${
          isActive ? "text-[#215B86]" : "text-white"
        }`}
      >
        {label}
      </span>
    </Link>
  );
};

export default MenubarBtn;
