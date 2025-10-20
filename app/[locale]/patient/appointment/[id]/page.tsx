"use client";

import { useEffect, useState } from "react";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import DatePicker, { Calendar } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import MobileBasamidIcon from "@/app/[locale]/components/shared/Icons/MobileBasamidIcon";
import HeartRateIcon from "@/app/[locale]/components/patient/icons/HeartRateIcon";
import Image from "next/image";
import BackIcon from "@/app/[locale]/components/shared/Icons/BackIcon";
import WheelDateTimePicker from "@/app/[locale]/components/patient/WhellDatePicker/WheelDatePicker";
import Button from "@/app/[locale]/components/shared/Button/Button";
import SelectBox from "@/app/[locale]/components/shared/SelectBox/SelectBox";
import AppointmentDetailModal from "@/app/[locale]/components/patient/AppointmentDetailModal/AppointmentDetailModal";
import { usePatinetContext } from "@/app/[locale]/context/patinetContext";
import { useLocale } from "next-intl";
import { useTranslations } from "use-intl";
import Fieldset from "@/app/[locale]/components/doctor/Fieldset/Fieldset";
import ToggleSwitch from "@/app/[locale]/components/shared/ToggleSwitch/ToggleSwitch";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
// import socket from "@/lib/socketClient";
import { StaticTimePicker } from '@mui/x-date-pickers/StaticTimePicker';
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import DesktopDateTimePicker from "@/app/[locale]/components/patient/DesktopDateTimePicker/DesktopDateTimePicker";
type Appointment = { date: string; number: number };
type Doctor = {
  name: string;
  specialty: string;
  address: string;
  visitFee: number;
  appointments: Appointment[];
};
type PeriodType = "yearly" | "monthly";

export default function DoctorPage() {
  const locale = useLocale();
  const t = useTranslations("patient.appointment.DoctorPageMoblie");
  const { id }: { id: string } = useParams();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [selectedFullDate, setSelectedFullDate] = useState("");
  const [status, setStatus] = useState("");
  const router = useRouter();
  const [visitType, setVisitType] = useState<"inPerson" | "online">("inPerson");
  const { selectedPatient } = usePatinetContext();

  // دریافت اطلاعات پزشک از سرور
  const loadDoctor = async () => {
    // const res = await fetch(`/api/doctor/${id}`);
    // const data = await res.json();
    setDoctor({
      name: "دکتر سینا سعیدی فر",
      specialty: "متخصص و جراح مغز",
      address: "ساختمان پزشکان",
      visitFee: 28000,
      appointments: [
        { date: "2025-06-20T15:30:00Z", number: 1 },
        { date: "2025-06-20T15:30:00Z", number: 2 },
        { date: "2025-06-20T16:30:00Z", number: 3 },
        { date: "2025-06-20T16:35:00Z", number: 4 },
        { date: "2025-06-20T15:40:00Z", number: 5 },
        { date: "2025-06-20T04:40:00Z", number: 6 },
        { date: "2025-06-20T16:45:00Z", number: 7 },
        { date: "2025-06-20T16:50:00Z", number: 8 },
        { date: "2025-06-20T15:55:00Z", number: 9 },
        { date: "2025-06-20T16:35:00Z", number: 10 },
        { date: "2025-07-20T15:30:00Z", number: 11 },
        { date: "2026-08-20T15:30:00Z", number: 12 },
        { date: "2024-08-20T15:30:00Z", number: 13 },
      ],
    });
  };

  useEffect(() => {
    if (!id) return;
    loadDoctor();

    // اتصال WebSocket
    // fetch("/api/socket"); // برای فعال کردن سرور WS در Next.js
    // socket.connect();

    // socket.on("reservation-updated", (data: any) => {
    //   if (data.id === id) {
    //     loadDoctor(); // دریافت جدیدترین نوبت‌ها
    //   }
    // });

    // return () => {
    //   socket.disconnect();
    // };
  }, [id]);

  // رزرو نوبت
  const handleReserve = async () => {
    if (!selectedFullDate) {
      setStatus("لطفاً تاریخ و زمان را انتخاب کنید.");
      return;
    }

    const res = await fetch(`/api/doctor/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: selectedFullDate
      }),
    });

    const result = await res.json();
    setStatus(result.message || "ثبت شد.");
    setSelectedFullDate("");

    // اطلاع به کاربران دیگر
    // socket.emit("reserve", { id });
  };

  const [isChecked, setIsChecked] = useState(false);
  const [periodType, setPeriodType] = useState<PeriodType>("monthly"); // monthly or yearly
  const [periodValue, setPeriodValue] = useState(
    t("BillingPeriod.monthOption", { count: 1 })
  );

  const periodOptions =
    periodType === "monthly"
      ? Array.from({ length: 12 }, (_, i) => ({
          value: t("BillingPeriod.monthOption", { count: i + 1 }),
          label: t("BillingPeriod.monthOption", { count: i + 1 }),
        }))
      : [
          {
            value: t("BillingPeriod.yearOption", { count: 1 }),
            label: t("BillingPeriod.yearOption", { count: 1 }),
          },
          {
            value: t("BillingPeriod.yearOption", { count: 2 }),
            label: t("BillingPeriod.yearOption", { count: 2 }),
          },
        ];

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  return (
    <div>
      {doctor ? (
        <>
          <div className="fixed inset-0  z-[9999999] overflow-auto bg-gray-100 ">
            <div className="flex h-full w-full items-center justify-center">
              <div className="grid h-full w-full max-w-md grid-rows-12 ">
                <div className="row-span-1 flex items-center justify-between ">
                  <MobileBasamidIcon className="mr-4 h-10 w-6" />
                  <HeartRateIcon />
                </div>
                <div className="row-span-11 flex flex-col ">
                  <div className="relative">
                    {" "}
                    <Image
                      src={
                        "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg"
                      }
                      alt=""
                      width={540}
                      height={360}
                      priority
                      className=" w-full object-contain"
                    />
                    <button
                      className="absolute left-4 top-4"
                      onClick={() => router.back()}
                    >
                      <BackIcon />
                    </button>
                  </div>
                  <div className="relative flex flex-1 flex-col justify-evenly rounded-t-[50px] bg-white pt-8 shadow">
                    <div className="z-99999999 absolute -top-14 left-0 right-0 px-7">
                      <div className="flex w-full flex-col items-center justify-center gap-y-1 rounded-lg bg-oceanDepth py-2 text-white">
                        <h2>
                          {t("title")}
                          {doctor.name}
                        </h2>
                        <div className="text-xs">{doctor.specialty}</div>
                        <div className="text-xs">{doctor.address}</div>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-center gap-x-2">
                      <button
                        className={`rounded-full  px-4 py-2 text-center text-xs  ${
                          visitType == "inPerson"
                            ? "bg-oceanDepth/10 text-oceanDepth"
                            : "bg-[#FAFAFA]  text-stoneGray"
                        }`}
                        onClick={() => setVisitType("inPerson")}
                      >
                        {t("inPerson")}
                      </button>
                      <button
                        className={`rounded-full  px-4 py-2 text-center text-xs  ${
                          visitType == "online"
                            ? "bg-oceanDepth/10 text-oceanDepth"
                            : "bg-[#FAFAFA]  text-stoneGray"
                        }`}
                        onClick={() => setVisitType("online")}
                      >
                        {t("online")}
                      </button>
                    </div>
                    <WheelDateTimePicker
                      dates={doctor.appointments.map((arr) => arr.date)}
                      calendar={
                        locale == "fa" || locale == "ar"
                          ? "jalaali"
                          : "gregorian"
                      }
                      onChange={(val) => {
                        console.log(val)
                        setSelectedFullDate(val)
                      }}
                    />
                    <div className="flex flex-1 flex-col justify-evenly gap-y-5 p-3">
                      <div className="flex  items-center">
                        <input
                          type="checkbox"
                          id="check"
                          className="h-5 w-5 ltr:mr-2 rtl:ml-2"
                          onChange={(e) => setIsChecked(e.target.checked)}
                        />
                        <label
                          className="text-sm text-oceanDepth"
                          htmlFor="check"
                        >
                          {t("RecurringAppointment")}
                        </label>
                      </div>
                      <div className="flex items-center justify-between gap-x-14">
                        <SelectBox
                          options={[
                            {
                              value: "monthly",
                              label: t("BillingPeriod.monthly"),
                            },
                            {
                              value: "yearly",
                              label: t("BillingPeriod.yearly"),
                            },
                          ]}
                          value={periodType}
                          onChange={(val: PeriodType) => {
                            setPeriodType(val);
                            setPeriodValue(
                              val === "monthly"
                                ? t("BillingPeriod.monthOption", { count: 1 })
                                : t("BillingPeriod.yearOption", { count: 1 })
                            );
                          }}
                          disable={!isChecked}
                        />

                        <SelectBox
                          options={periodOptions}
                          value={periodValue}
                          onChange={(val) => setPeriodValue(val)}
                          disable={!isChecked}
                        />
                      </div>
                      <Button
                        variant="oceanDepth"
                        title={t("btnTitle")}
                        className="w-full"
                        onClick={() => setIsModalOpen(true)}
                      />{" "}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="flex h-svh w-full items-center justify-center ">
            <Fieldset
              legend="دریافت نوبت"
              className="!m-0 grid w-full max-w-5xl grid-cols-11 p-7"
            >
              <div className="col-span-3 flex flex-col items-center justify-center gap-y-5">
                <Image
                  alt=""
                  className="size-40 rounded-full object-cover object-center"
                  src={
                    "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg"
                  }
                  priority
                  width={128}
                  height={128}
                />
                <div className="flex  w-full flex-col items-center justify-center gap-y-1 rounded-lg bg-oceanDepth py-2 text-white">
                  <h2 className="text-sm">
                    {t("title")}
                    {doctor.name}
                  </h2>
                  <div className="text-xs">{doctor.specialty}</div>
                  <div className="text-xs">{doctor.address}</div>
                </div>
                <ToggleSwitch
                  onChange={(val) => setVisitType(val as "inPerson" | "online")}
                  items={[
                    { lable: t("online"), value: "online" },
                    { lable: t("inPerson"), value: "inperson", default: true },
                  ]}
                />
              </div>
         <DesktopDateTimePicker language="en" availableSlots={doctor.appointments.map((arr) => arr.date)}/>
              <div className="col-span-12 mt-4 grid grid-cols-4 gap-x-28">
                <div className="col-span-2">
                  {" "}
                  <div className="mb-4  flex items-center">
                    <input
                      type="checkbox"
                      id="check"
                      className="h-5 w-5 ltr:mr-2 rtl:ml-2"
                      onChange={(e) => setIsChecked(e.target.checked)}
                    />
                    <label className="text-sm text-oceanDepth" htmlFor="check">
                      {t("RecurringAppointment")}
                    </label>
                  </div>
                  <div className="flex items-center justify-between gap-x-14">
                    <SelectBox
                      options={[
                        {
                          value: "monthly",
                          label: t("BillingPeriod.monthly"),
                        },
                        {
                          value: "yearly",
                          label: t("BillingPeriod.yearly"),
                        },
                      ]}
                      value={periodType}
                      onChange={(val: PeriodType) => {
                        setPeriodType(val);
                        setPeriodValue(
                          val === "monthly"
                            ? t("BillingPeriod.monthOption", { count: 1 })
                            : t("BillingPeriod.yearOption", { count: 1 })
                        );
                      }}
                      disable={!isChecked}
                    />

                    <SelectBox
                      options={periodOptions}
                      value={periodValue}
                      onChange={(val) => setPeriodValue(val)}
                      disable={!isChecked}
                    />
                  </div>
                </div>
                <div className="col-span-2 grid grid-cols-3 content-end gap-x-4">
                  <Button
                    variant="oceanDepth"
                    title={t("btnTitle")}
                    className="col-span-2 "
                    onClick={() => setIsModalOpen(true)}
                  />
                  <Button
                    variant="red"
                    title={t("CancelBtnTitle")}
                    className="col-span-1 "
                    onClick={() => setIsModalOpen(true)}
                  />
                </div>
              </div>
            </Fieldset>

            <button
              className="absolute left-4 top-[10%]"
              onClick={() => router.back()}
            >
              <BackIcon className="h-8 w-8" />
            </button>
          </div> */}
        </>
      ) : (
        <p className="text-center  ">در حال بارگذاری پزشک...</p>
      )}

      <AppointmentDetailModal
        onClose={() => setIsModalOpen(false)}
        isOpen={isModalOpen}
        btn={
          <Button
            title={t("DetailModalTitle")}
            variant="green"
            className="w-full"
            onClick={() => {
              // برو به صفحه پرداخت
              router.replace("/patient/home?status=success&Authority=23472394");
            }}
          />
        }
        appointment={{
          id: id,
          name: selectedPatient?.fullName,
          doctor: {
            name: doctor?.name,
            rating: 4.5,
            expertise: doctor?.specialty,
            avatar:
              "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
          },
          appointmentNumber: 24,
          appointmentDate: "1403/01/02",
          appointmentTime: "14:00",
          isRecurring: isChecked,
          recurrenceInterval: ` ${periodType}/${periodValue} `,
          paymentAmount: doctor?.visitFee || 0,
          status: "completed",
        }}
      />
    </div>
  );
}
