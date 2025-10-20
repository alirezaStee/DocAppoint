import Link from "next/link";
import BackIcon from "../../shared/Icons/BackIcon";
import { Swiper } from "swiper/types";
import Carousel from "../../doctor/Carousel/Carousel";
import RecommendedDoctorCart, {
  RecommendedDoctorsCartProps,
} from "../RecommendedDoctorCart/RecommendedDoctorCart";
import { getTranslations } from "next-intl/server";

export default async function RecommendedDoctors({
  list,
}: {
  list: RecommendedDoctorsCartProps[];
}) {
  const t = await getTranslations("patient.home.TopDoctors");
  return (
    <div className="my-1">
      <div className="my-1 flex items-center justify-between lg:hidden">
        <h2 className="text-sm">{t("LeadingDoctors")}</h2>
        <Link
          href={"appointment"}
          className="flex items-center justify-center gap-x-0.5 text-xs text-oceanDepth hover:text-blue-950 "
        >
          {t("ShowAll")}
          <BackIcon className="h-3 w-3 ltr:scale-x-[-1]" />
        </Link>
      </div>
      <Carousel swiperClassName="!py-4 !px-2 " navigation={false}>
        {list.map((docotr, index) => (
          <RecommendedDoctorCart
            key={`RecommendedDoctorCart-${index}`}
            {...docotr}
          />
        ))}
      </Carousel>
    </div>
  );
}
