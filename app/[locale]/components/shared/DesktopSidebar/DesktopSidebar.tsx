import BasamidIcon from "../Icons/DekstopBasamidIcon";
import MenubarBtn from "../MenubarBtn/MenubarBtn";
import HeartRateIcon from "../../doctor/Icons/HeartRateIcon";
import { useLocale } from "next-intl";
import BasamidWhiteLogo from "../Icons/BasamidWhiteLogo";

export default function DesktopSidebar({ menuItems, pathname }) {
  const lastItem = menuItems[menuItems.length - 1];
  const locale = useLocale();
  return (
    <aside
      className="fixed top-0 z-40 hidden h-screen w-64 flex-col border-[#31BB80] bg-[#31BB80] shadow-lg lg:flex ltr:left-0 rtl:right-0"
      aria-label="Desktop sidebar"
    >
      <div className="flex h-full flex-col justify-between   py-6">
        {/* Logo Section */}
        <div className="mb-8 self-center">
          <BasamidWhiteLogo
            className="w-24"
            language={locale as "fa" | "ar" | "en"}
          />
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-1 flex-col gap-4">
          {menuItems.slice(0, -1).map((item) => (
            <MenubarBtn
              key={item.href}
              label={item.name}
              href={item.href}
              Svg={item.svg}
              pathname={pathname}
              className="text-sm text-white hover:bg-[#2AA371] ltr:ml-3 rtl:mr-3"
            />
          ))}
        </nav>

        {/* Logout & Heart Rate Section */}
        <div className="mt-8 space-y-8">
          <HeartRateIcon className="w-full text-white" />
          <MenubarBtn
            key={lastItem.href}
            label={lastItem.name}
            href={lastItem.href}
            Svg={lastItem.svg}
            pathname={pathname}
            className="text-white hover:bg-[#2AA371] ltr:ml-3 rtl:mr-3"
          />
        </div>
      </div>
    </aside>
  );
}
