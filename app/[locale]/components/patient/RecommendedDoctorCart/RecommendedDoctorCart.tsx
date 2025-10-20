import Image from "next/image";
import docotrImage from "@/public/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg";
import Link from "next/link";
import StarIcon from "../icons/StarIcon";
import Button from "../../shared/Button/Button";
import { useTranslations } from "next-intl";
export interface RecommendedDoctorsCartProps {
  id: string;
  photo: string;
  name: string;
  specialty: string;
  rating: number;
}
export default function RecommendedDoctorCart(
  props: RecommendedDoctorsCartProps
) {
  const t=useTranslations("components.patient.RecommendedDoctorCart")
  return (
    <div className="overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:scale-105 ">
      {" "}
      <Link className="" href={`/patient/appointment/${props.id}`}>
        <div className="w-full">
          <Image
            src={docotrImage}
            alt="docotor image"
            width={360}
            height={540}
            className="w-full object-contain "
          />
        </div>
        <div className="p-1">
          <div className="text-center text-sm font-bold">{props.name}</div>
          <div className="my-0.5 flex items-center justify-between text-xs">
            <span className="text-stoneGray/70">{props.specialty}</span>
            <span className="flex items-center justify-center">
              {" "}
              {props.rating}
              <StarIcon />
            </span>
          </div>
          <Button
            variant="darkGreen"
            title={t("btnTitle")}
            className="hidden w-full lg:block text-sm text-nowrap"
            padding="px-4 py-2"
          />
        </div>
      </Link>
    </div>
  );
}
