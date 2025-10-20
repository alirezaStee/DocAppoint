import { getTranslations } from "next-intl/server";
import DecorativeImage from "../../doctor/DecorativeImage/DecorativeImage";
import doctorSvg from "@/public/images/doctor.svg";
import Image from "next/image";
import userImage from "@/public/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg";
export default async function WelecomCart({
  name,
  label = "",
  className,
}: {
  name: string;
  className?: string;
  label?: "آقای" | "خانم" | "دکتر" | "";
}) {
  const t = await getTranslations("components.shared.WelecomCart");
  const welcomeParts = {
    prefix: t('welcome.prefix'),
    suffix: t('welcome.suffix')
  };
  return (
    <div
      className={`relative h-36 w-full rounded-2xl bg-oceanDepth p-4 shadow-lg md:h-28 ${className} flex items-center`}
    >
      <Image
        alt=""
        className="size-24 rounded-full object-cover object-center"
        src={userImage}
        priority
        width={128}
        height={128}
      />
      <div className="rtl:mr-3 ltr:ml-3">
        <p className="text-base text-white md:text-lg">
         {welcomeParts.prefix} {label} <span className="font-bold">{name}</span> {welcomeParts.suffix}
        </p>
        <p className="mt-3 text-xs  text-white md:mt-5 md:text-sm ">
         {t("subtitle")}
        </p>
      </div>
      <DecorativeImage
        src={doctorSvg}
        position="rtl:left-1 ltr:right-1 rtl:md:left-10 ltr:md:right-10 bottom-0 w-16 md:w-20 ltr:scale-x-[-1]"
        width={85}
        height={120}
        alt=""
        opacity="opacity-100"
      />
    </div>
  );
}
