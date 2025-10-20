"use client";
import { useEffect, useRef, useState } from "react";
import AppointmentCard from "../AppointmentCard/AppointmentCard";
import SelectPatientModal from "../SelectPatientModal/SelectPatientModal";
import { useRouter } from "next/navigation";
import ArrowLeftIcon from "../../doctor/Icons/ArrowLeftIcon";
import ArrowRightIcon from "../../shared/Icons/ArrowRight";
import useTailwindBreakpoint from "@/app/[locale]/hooks/useTailwindBreakpoint";
import { useTranslations } from "next-intl";

export default function DoctorList({ initalDocotr }) {
  const t=useTranslations("patient.appointment.Doctors")
  const [doctor, setDoctor] = useState(initalDocotr);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(initalDocotr.length);
  const [doctorId, setDoctorId] = useState();
  const bottomRef = useRef(null);
  const [showSelectModal, setShowSelectModal] = useState<boolean>(false);
  const router = useRouter();
  const breakpoint = useTailwindBreakpoint();
const isLargeScreen = ["lg", "xl", "2xl"].includes(breakpoint);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !loading) {
        loadMoreDoctors();
      }
    });

    if (bottomRef.current) {
      observer.observe(bottomRef.current);
    }

    return () => {
      if (bottomRef.current) {
        observer.unobserve(bottomRef.current);
      }
    };
  }, [loading, bottomRef.current]);
  const loadMoreDoctors = async () => {
    setLoading(true);
    // const res = await fetch(`api/doctor?offset=${offset}`);
    // const newDocotr = await res.json();
    const newDocotr = [
      {
        id: Math.floor(Math.random() * 10000),
        name: "5388سینا سعیدی فر",
        doctor: {
          name: "  5388سینا سعیدی فر",
          rating: 4.5,
          expertise: "قلب و عروق",
          avatar:
            "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
        },
        appointmentNumber: 24,
        appointmentDate: "1403/01/02",
        appointmentTime: "14:00",
        isRecurring: true,
        recurrenceInterval: " هر 5 هفته",
        paymentAmount: 24000,
        status: "completed",
      },
    ];
    setDoctor((docotr) => [...docotr, ...newDocotr]);
    setOffset((prev) => prev + newDocotr.length);
    setLoading(false);
  };
  return (
    <div className="">
      <div className=" flex-col lg:gap-y-5  flex">
        {doctor.map((doc) => (
          <AppointmentCard
            appointment={doc}
            splitLayout={isLargeScreen}
            key={doc.id}
            // onclick={() => {
            //   setDoctorId(doc.id);
            //   setShowSelectModal(true);
            // }}
            button={
              <div className="flex justify-between items-center bg-oceanDepth p-1 lg:px-4 lg:py-1 hover:bg-sky-900 gap-x-2 cursor-pointer rounded-lg" onClick={() => {
                setDoctorId(doc.id);
                setShowSelectModal(true);
              }}>
                <span className="text-white hidden lg:block !text-sm">{t("AppointmentCardBtnTitle")}</span>
                <ArrowRightIcon className=" w-6 h-6   ltr:scale-x-[-1]" />
              </div>
            }
          />
        ))}
        <div ref={bottomRef} className="h-10"></div>
      </div>


      {loading && <h1>در حال بارگیری</h1>}

      <SelectPatientModal
        isOpen={showSelectModal}
        onCloseAction={() => {
          setShowSelectModal(false);
          router.push(`/patient/appointment/${doctorId}`);
        }}
      />
    </div>
  );
}
