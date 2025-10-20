"use client";
import React from "react";
import MenubarBtn from "../../shared/MenubarBtn/MenubarBtn";

import DesktopSidebar from "../../shared/DesktopSidebar/DesktopSidebar";
import ExitIcon from "../../shared/Icons/ExitIcon";
import HomeIcon from "../icons/HomeIcon";
import PluseIcon from "../icons/PluseIcon";

import UserIcon from "../icons/UserIcon";
import SalamatIcon from "../icons/SalamatIcon";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import MobileMenuBar from "../../shared/MoblieSidebar/MoblieSidebar";

interface MenuItem {
  name: string;
  href: string;
  svg: React.ReactNode;
}

export default function PatientMenuBar() {
  const pathname = usePathname();

  const t = useTranslations("menubar.patient");

  const menuItems: MenuItem[] = [
    {
      name: t("home"),
      href: "/patient/home",
      svg: <HomeIcon className="h-6 w-6 lg:h-8 lg:w-8" />,
    },
    {
      name: t("salamt"),
      href: "/patient/salamt",
      svg: <SalamatIcon className="!h-6 !w-6 lg:!h-8 lg:!w-8" />,
    },
    {
      name: t("appointment"),
      href: "/patient/appointment",
      svg: (
        <PluseIcon className="h-6 w-6 text-oceanDepth hover:text-oceanDepth lg:h-8 lg:w-8 lg:text-current " />
      ),
    },

    {
      name: t("profile"),
      href: "/patient/profile",
      svg: <UserIcon className="h-6 w-6 lg:h-8 lg:w-8" />,
    },
    {
      name: t("logout"),
      href: "/patient/logout",
      svg: <ExitIcon className="h-6 w-6 lg:h-8 lg:w-8" />,
    },
  ];
  const centerIndex = Math.floor(menuItems.length / 2);
  return (
    <>
      {/* Mobile Bottom Navigation */}
      {/* <aside
        className="fixed bottom-0 left-0 z-50 flex h-16  w-full justify-center  lg:hidden "
        aria-label="Mobile navigation"
      >
        <div className="relative flex w-full  items-center justify-around rounded-t-3xl bg-green-500 shadow-md">
          {menuItems.map((item, index) =>
            index === centerIndex ? (
              <div
                key={item.name}
                className="absolute -top-6 left-1/2 z-10 -translate-x-1/2 transform rounded-full border border-gray-300 bg-white p-4 shadow-lg"
              >
                <MenubarBtn
                  label=""
                  href={item.href}
                  Svg={item.svg}
                  pathname={pathname}
                  className="inline-flex flex-col items-center text-xs font-medium text-blue-400 py-3 px-4 flex-grow"
                />
              </div>
            ) : (
              <MenubarBtn
                key={item.name}
                label={item.name}
                href={item.href}
                Svg={item.svg}
                pathname={pathname}
                className="inline-flex flex-col items-center text-xs font-medium py-3 px-4 text-white flex-grow"
              />
            )
          )}
        </div>
      </aside> */}
      {/* Moblie Sidebar */}
      <MobileMenuBar
        centerIndex={centerIndex}
        menuItems={menuItems}
        pathname={pathname}
      />
      {/* Desktop Sidebar */}
      <DesktopSidebar menuItems={menuItems} pathname={pathname} />
    </>
  );
}
