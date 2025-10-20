

import Image from "next/image";
import { Appointment } from "../AppointmentHistory/AppointmentHistory";
import { addSeparator } from "@/app/[locale]/utils/number";
import StarIcon from "../icons/StarIcon";
import Link from "next/link";
import { ReactNode } from "react";
import FullEyeIcon from "../../shared/Icons/FullEyeIcon";
import { useTranslations } from "next-intl";

interface AppointmentCardProps {
  appointment: any;
  link?: boolean;
  href?: string;
  borderClasses?: string;
  basicClass?: string;
  button?: ReactNode; // افزودن prop برای دکمه قابل تنظیم
  splitLayout?: boolean;
}

export default function AppointmentCard({
  appointment,
  link,
  href,
  splitLayout,
  borderClasses = "border-none",
  basicClass = "flex w-full flex-col sm:flex-row justify-between rounded-2xl p-3 sm:p-4 text-xs text-stoneGray shadow-md",
  button = <FullEyeIcon className="h-4 w-4 rounded bg-forsetGreen p-1 before:text-white"/>, 
}: AppointmentCardProps) {
  const t=useTranslations("components.patient.AppointmentCard")
  const oldContext = (
    <div className="flex w-full  flex-row gap-4">
      {/* سمت چپ - اطلاعات پزشک */}
      <div className="flex flex-1 flex-row gap-3 sm:gap-4">
        <div className="relative  h-[90px] w-[90px] overflow-hidden rounded-2xl">
          <Image
            src={appointment.doctor.avatar}
            alt={appointment.doctor.name || ""}
            fill
            sizes="(max-width: 640px) 70px, 90px"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
        
        <div className="flex flex-col gap-y-1">
          <h3 className="font-bold text-[#333333] text-sm ">
            {t("title")} {appointment.doctor.name}
          </h3>
          <div className="text-xs ">
          {t("subTitle")} {appointment.doctor.expertise}
          </div>
          
          <div className="flex items-center text-[#333333] text-xs ">
            {appointment.appointmentDate}{" "}
            <svg
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="ml-1"
            >
              <path
                d="M6.54757 7.88324H1.31135C0.825427 7.88324 0.431641 7.48945 0.431641 7.00396V1.76642C0.431641 1.28051 0.825427 0.886719 1.31135 0.886719H6.54757C7.03221 0.889718 7.42428 1.2818 7.42728 1.76642V6.99925C7.42685 7.48559 7.03392 7.88024 6.54757 7.88324ZM1.31135 1.43214C1.12923 1.43214 0.981403 1.57997 0.981403 1.76208V6.99918C0.981403 7.1813 1.12924 7.32912 1.31135 7.32912H6.54757C6.72969 7.32912 6.87751 7.18129 6.87751 6.99918V1.76636C6.87751 1.58424 6.72967 1.43642 6.54757 1.43642L1.31135 1.43214Z"
                fill="black"
              />
              <path
                d="M2.46998 2.43535C2.31829 2.43535 2.19531 2.31237 2.19531 2.16025V0.392283C2.19531 0.240595 2.31829 0.117188 2.46998 0.117188C2.6221 0.117188 2.74508 0.240595 2.74508 0.392283V2.16025C2.7455 2.23352 2.71637 2.30337 2.66495 2.35521C2.6131 2.40663 2.54325 2.43535 2.46998 2.43535Z"
                fill="black"
              />
              <path
                d="M5.38404 2.43535C5.23235 2.43535 5.10938 2.31237 5.10938 2.16025V0.392283C5.10938 0.240595 5.23235 0.117188 5.38404 0.117188C5.53616 0.117188 5.65914 0.240595 5.65914 0.392283V2.16025C5.65914 2.2331 5.63 2.30337 5.57858 2.35479C5.52716 2.4062 5.45688 2.43535 5.38404 2.43535Z"
                fill="black"
              />
              <path
                d="M7.15307 3.58101H0.702402C0.550714 3.58101 0.427734 3.45803 0.427734 3.30635C0.427734 3.15423 0.550714 3.03125 0.702402 3.03125H7.15307C7.30475 3.03125 7.42773 3.15423 7.42773 3.30635C7.42773 3.45803 7.30475 3.58101 7.15307 3.58101Z"
                fill="black"
              />
            </svg>
          </div>
          
          <div className="text-xs sm:text-sm">
          {t("costTitle")} : {addSeparator(appointment.paymentAmount, ",")} {t("currencyTit")}
          </div>
        </div>
      </div>

      {/* سمت راست - امتیاز و دکمه */}
      <div className="flex flex-col items-center justify-between sm:justify-center gap-2 sm:gap-4">
        <div className="flex items-center text-xs sm:text-sm">
          {appointment.doctor.rating} <StarIcon />
        </div>
        <div >
          {button}
        </div>
      </div>
    </div>
  );
  const newContext = (
    <div className="flex w-full flex-col sm:flex-row gap-4 justify-between text-lg">
      {/* بخش 1: عکس */}
      <div className="flex-shrink-0">
        <div className="relative h-[100px] w-[100px] overflow-hidden rounded-2xl">
          <Image
            src={appointment.doctor.avatar}
            alt={appointment.doctor.name || ""}
            fill
            // sizes="(max-width: 640px) 70px, 100px"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
      </div>
  
      {/* بخش 2: نام و تخصص */}
      <div className="flex flex-col justify-evenly">
        <h3 className="font-bold text-[#333333] ">
        {t("title")} {appointment.doctor.name}
        </h3>
        <div className="text-base">
        {t("subTitle")} {appointment.doctor.expertise}
        </div>
      </div>
  
      {/* بخش 3: زمان و هزینه */}
      <div className="flex flex-col justify-evenly   text-[#333333]">
        <div className="flex items-center">
          {appointment.appointmentDate}
          <svg
            width="8"
            height="8"
            viewBox="0 0 8 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="ml-1"
          >
            {/* ... path ها ... */}
          </svg>
        </div>
        <div className="text-stoneGray text-base">
        {t("costTitle")} : {addSeparator(appointment.paymentAmount, ",")} {t("currencyTit")}
        </div>
      </div>
  
      {/* بخش 4: امتیاز و دکمه */}
      <div className="flex flex-col justify-between items-center  gap-2 sm:gap-4 ">
        <div className="flex items-center text-xs sm:text-sm">
          {appointment.doctor.rating} <StarIcon />
        </div>
        <div>{button}</div>
      </div>
    </div>
  );
  const context = splitLayout ? newContext : oldContext;

  return (
    <>
      {link ? (
        <Link
          href={href || ""}
          className={`${basicClass} ${borderClasses}`}
        >
          {context}
        </Link>
      ) : (
        <div
          className={`${basicClass} ${borderClasses}`}
        >
          {context}
        </div>
      )}
    </>
  );
}