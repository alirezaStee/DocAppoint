"use client";

import { useState, useEffect } from "react";
import TabsContainer from "../../doctor/Tabs/Tabs";
import AppointmentCard from "../AppointmentCard/AppointmentCard";
import AppointmentDetailModal from "../AppointmentDetailModal/AppointmentDetailModal";
import Button from "../../shared/Button/Button";
import { useTranslations } from "next-intl";
import FullEyeIcon from "../../shared/Icons/FullEyeIcon";
import ChatIcon from "../../shared/Icons/ChatIcon";

export interface Appointment {
  id: string | number;
  name?: string;
  doctor: {
    name?: string;
    rating: number;
    expertise?: string;
    avatar: string;
    address?: string;
  };
  status: "upcoming" | "completed";
  appointmentNumber: number;
  appointmentDate: string;
  appointmentTime: string;
  isRecurring: boolean;
  recurrenceInterval?: string;
  paymentAmount: number;
}

export default function AppointmentHistory() {
  const t = useTranslations("patient.salamt.appointmentHistory");
  const [activeTab, setActiveTab] = useState<"upcoming" | "completed">(
    "upcoming"
  );
  const [appointments, setAppointments] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const openAppointmentDetails = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setIsModalOpen(true);
  };

  // تابع دریافت نوبت‌ها بر اساس نوع
  const fetchAppointments = async (type: "upcoming" | "completed") => {
    setAppointments([
      {
        id: 1,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        visited: true,
      },
      {
        id: 2,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        visited: true,
      },
      {
        id: 3,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        visited: false,
      },
      {
        id: 4,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        visited: false,
      },
      {
        id: 5,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        status: "upcoming",
      },
      {
        id: 6,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        status: "upcoming",
      },
      {
        id: 7,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        visited: true,
      },
      {
        id: 8,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        visited: true,
      },
      {
        id: 9,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        visited: true,
      },
      {
        id: 10,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        visited: true,
      },
      {
        id: 11,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        status: "upcoming",
      },
      {
        id: 12,
        name: "سینا سعیدی فر",
        doctor: {
          name: "سینا سعیدی فر",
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
        status: "upcoming",
      },
    ]);

    // try {
    //   setLoading(true);
    //   setError(null);

    // دریافت داده‌ها از API
    //   const response = await fetch(`/api/appointments/${type}`);
    //   if (!response.ok) throw new Error('خطا در دریافت نوبت‌ها');

    //   const data = await response.json();
    //   setAppointments(data);
    // } catch (err) {
    //   setError(err instanceof Error ? err.message : 'خطای ناشناخته');
    //   console.error('Fetch error:', err);
    // } finally {
    //   setLoading(false);
    // }
  };

  const handleTabChange = (tabId: string) => {
    const newTab = tabId as "upcoming" | "completed";
    setActiveTab(newTab);
    fetchAppointments(newTab);
  };

  useEffect(() => {
    fetchAppointments(activeTab);
  }, [activeTab]);

  const renderAppointments = () => {
    // if (loading) {
    //   return (
    //     <div className="flex flex-col gap-4">
    //       {[1, 2, 3].map((i) => (
    //         <div key={i} className="bg-gray-100 rounded-lg p-4 animate-pulse">
    //           <div className="h-4 bg-gray-300 rounded w-1/3 mb-3"></div>
    //           <div className="h-3 bg-gray-300 rounded w-2/3 mb-2"></div>
    //           <div className="h-3 bg-gray-300 rounded w-1/4"></div>
    //         </div>
    //       ))}
    //     </div>
    //   );
    // }

    // if (error) {
    //   return (
    //     <div className="text-center py-8">
    //       <p className="text-red-500 mb-3">{error}</p>
    //       <button
    //         onClick={() => fetchAppointments(activeTab)}
    //         className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
    //       >
    //         تلاش مجدد
    //       </button>
    //     </div>
    //   );
    // }

    // if (appointments.length === 0) {
    //   return (
    //     <div className="text-center py-8 text-gray-500">
    //       {activeTab === "upcoming"
    //         ? "هیچ نوبت آینده‌ای وجود ندارد"
    //         : "هیچ نوبت گذشته‌ای وجود ندارد"}
    //     </div>
    //   );
    // }

    return (
      <div className="space-y-4 lg:grid lg:grid-cols-12 lg:gap-7 lg:space-y-0">
        {appointments.map(
          (appointment) =>
            appointment.status == activeTab && (
              <div key={appointment.id} className="lg:col-span-6 xl:col-span-4">
                <AppointmentCard
                  appointment={appointment}
                  button={
                    <div className="flex gap-x-1">
                      <Button
                        variant="darkGreen"
                        icon={<FullEyeIcon />}
                        iconPosition="center"
                        padding="p-1"
                        onClick={() => openAppointmentDetails(appointment)}
                      />
                      <Button
                        variant="darkGreen"
                        icon={<ChatIcon />}
                        iconPosition="center"
                        padding="p-1"
                        onClick={() => openAppointmentDetails(appointment)}
                      />
                    </div>
                  }
                  borderClasses={`${
                    appointment.status == "completed" && appointment.visited
                      ? "border border-mintGreen"
                      : !appointment.visited && appointment.status == "completed"
                      ? "border border-coralPink"
                      : "border border-oceanDepth"
                  }`}
                />
              </div>
            )
        )}
      </div>
    );
  };

  return (
    <div className="p-4 ">
      <div className=" ">
        <TabsContainer
          persistInURL={false}
          onTabChange={handleTabChange}
          containerClass="lg:scrollbar-hide max-lg:mb-6 max-lg:flex  max-lg:items-center max-lg:justify-center lg:my-3 lg:inline-flex lg:overflow-x-auto lg:border-b lg:border-gray-200"
          tabButtonClass="max-lg:border-none  max-lg:bg-stoneGray max-lg:px-6 max-lg:py-2
          max-lg:text-center max-lg:text-xs max-lg:text-white lg:flex-shrink-0  lg:px-8 lg:py-2.5 rtl:max-lg:first:rounded-r-xl rtl:max-lg:last:rounded-l-xl ltr:max-lg:first:rounded-l-xl ltr:max-lg:last:rounded-r-xl"
          activeTabClass="max-lg:border-none max-lg:!bg-oceanDepth lg:md:border-b-[3px] lg:border-b-2 lg:lg:border-b-4 lg:border-lavenderMist lg:text-lavenderMist"
          tabs={[
            {
              id: "upcoming",
              label: t("upcomingAppointmentsTitle"),
              content: renderAppointments(),
            },
            {
              id: "completed",
              label: t("pastAppointmentsTitle"),
              content: renderAppointments(),
            },
          ]}
        />
      </div>
      <AppointmentDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        appointment={selectedAppointment}
        remainingTime
        btn={
          <Button
            variant="lavenderMist"
            title="بستن"
            className="w-full max-w-md "
            onClick={() => setIsModalOpen(false)}
          />
        }
      />
    </div>
  );
}
