import React from "react";
import MenubarBtn from "../MenubarBtn/MenubarBtn";

const MobileMenuBar = ({ menuItems, centerIndex, pathname }) => {
  return (
    <aside
      className="fixed bottom-0 left-0 z-50 flex h-16 w-full justify-center lg:hidden"
      aria-label="Mobile navigation"
    >
      <div className="relative grid h-full w-full max-w-lg grid-cols-6 rounded-t-3xl bg-[#31BB80] shadow-lg">
        {menuItems.map((item, index) =>
          index === centerIndex ? (
            <div
              key={`mobileMenuBar-${index}`}
              className="col-span-2 flex items-center justify-center"
            >
              <div className="-mt-10 rounded-t-full bg-[#31BB80] p-1.5">
                <MenubarBtn
                  key={item.name}
                  href={item.href}
                  Svg={item.svg}
                  pathname={pathname}
                  className={`flex h-14 w-14 items-center justify-center rounded-full bg-white ${
                    pathname.startsWith(item.href) ? "text-white" : "text-blue-400"
                  }`}
                />
              </div>
            </div>
          ) : (
            <MenubarBtn
              key={item.name}
              label={item.name}
              href={item.href}
              Svg={item.svg}
              pathname={pathname}
              className={`ltr:first:!rounded-tl-3xl ltr:last:!rounded-tr-3xl rtl:first:!rounded-tr-3xl rtl:last:rounded-tl-3xl ${
                pathname.startsWith(item.href) ? "text-white" : "text-blue-400"
              }`}
            />
          )
        )}
      </div>
    </aside>
  );
};

export default MobileMenuBar;
