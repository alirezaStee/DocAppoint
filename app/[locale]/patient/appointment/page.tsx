import Fieldset from "@/app/[locale]/components/doctor/Fieldset/Fieldset";
import AppointmentCard from "@/app/[locale]/components/patient/AppointmentCard/AppointmentCard";
import DoctorList from "@/app/[locale]/components/patient/DoctorList/DoctorList";
import FilterMenu from "@/app/[locale]/components/patient/FilterMenu/FilterMenu";
import SearchBar from "@/app/[locale]/components/patient/SearchBar/SearchBar";
import { getTranslations } from "next-intl/server";
import { FilterProvider } from "../../context/appointementFilterContext";
import FilterList from "../../components/patient/FilterList/FilterList";


export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  const t = await getTranslations("patient.appointment");
  const doc = [
    {
      id: 3,
      name: "سینا سعیدی فر",
      doctor: {
        name: "3ر",
        rating: 4.5,
        expertise: "قلب و عروق",
        avatar: "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
      },
      appointmentNumber: 24,
      appointmentDate: "1403/01/02",
      appointmentTime: "14:00",
      isRecurring: true,
      recurrenceInterval: " هر 5 هفته",
      paymentAmount: 24000,
      status: "completed",
    },
    {
      id: 5,
      name: "5سینا سعیدی فر",
      doctor: {
        name: "5سینا سعیدی فر",
        rating: 4.5,
        expertise: "قلب و عروق",
        avatar: "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
      },
      appointmentNumber: 24,
      appointmentDate: "1403/01/02",
      appointmentTime: "14:00",
      isRecurring: true,
      recurrenceInterval: " هر 5 هفته",
      paymentAmount: 24000,
      status: "completed",
    },

    {
      id: 33,
      name: "33سینا سعیدی فر",
      doctor: {
        name: "zdfسینا سعیدی فر",
        rating: 4.5,
        expertise: "قلب و عروق",
        avatar: "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
      },
      appointmentNumber: 24,
      appointmentDate: "1403/01/02",
      appointmentTime: "14:00",
      isRecurring: true,
      recurrenceInterval: " هر 5 هفته",
      paymentAmount: 24000,
      status: "completed",
    },
    {
      id: 53,
      name: "53سینا سعیدی فر",
      doctor: {
        name: "سینا سعsdfیدی فر",
        rating: 4.5,
        expertise: "قلب و عروق",
        avatar: "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
      },
      appointmentNumber: 24,
      appointmentDate: "1403/01/02",
      appointmentTime: "14:00",
      isRecurring: true,
      recurrenceInterval: " هر 5 هفته",
      paymentAmount: 24000,
      status: "completed",
    },
    {
      id: 93,
      name: "93سینا سعیدی فر",
      doctor: {
        name: "سینا سعfghیدی فر",
        rating: 4.5,
        expertise: "قلب و عروق",
        avatar: "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
      },
      appointmentNumber: 24,
      appointmentDate: "1403/01/02",
      appointmentTime: "14:00",
      isRecurring: true,
      recurrenceInterval: " هر 5 هفته",
      paymentAmount: 24000,
      status: "completed",
    },
    {
      id: 95,
      name: "95سینا سعیدی فر",
      doctor: {
        name: "سینا sdfسعیدی فر",
        rating: 4.5,
        expertise: "قلب و عروق",
        avatar: "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
      },
      appointmentNumber: 24,
      appointmentDate: "1403/01/02",
      appointmentTime: "14:00",
      isRecurring: true,
      recurrenceInterval: " هر 5 هفته",
      paymentAmount: 24000,
      status: "completed",
    },
    {
      id: 23,
      name: "23سینا سعیدی فر",
      doctor: {
        name: "سینا سdhgfhعیدی فر",
        rating: 4.5,
        expertise: "قلب و عروق",
        avatar: "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
      },
      appointmentNumber: 24,
      appointmentDate: "1403/01/02",
      appointmentTime: "14:00",
      isRecurring: true,
      recurrenceInterval: " هر 5 هفته",
      paymentAmount: 24000,
      status: "completed",
    },
    {
      id: 24,
      name: "24سینا سعیدی فر",
      doctor: {
        name: "سیناdfg سعیدی فر",
        rating: 4.5,
        expertise: "قلب و عروق",
        avatar: "/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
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
  return (
    <FilterProvider>
      <div className="h-screen lg:grid lg:grid-cols-12  lg:gap-2 lg:px-5 lg:py-9 ">
        <div className="hidden  lg:col-span-3 lg:block">
          <Fieldset
            legend={t("FilterMenuBar.FieldsetTitle")}
            showAbove="lg"
            className="p-1"
          >
            <FilterMenu />
          </Fieldset>
        </div>
        <div className=" lg:col-span-9 lg:flex lg:min-h-0 lg:flex-col">
          <div className="lg:flex lg:min-h-0 lg:flex-1 lg:flex-col   ">
            {" "}
            <Fieldset
              legend={t("Doctors.FieldsetTitle")}
              showAbove="lg"
              className="flex min-h-0 flex-1 flex-col p-3"
            >
              <div className="flex h-full min-h-0 flex-1 flex-col  overflow-y-auto   p-2  lg:p-5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-oceanDepth [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar]:w-1.5">
                {" "}
                <SearchBar placeholder={`${t("Doctors.searchTitle")} ...`} />
                <FilterList/>
                <DoctorList initalDocotr={doc} />
              </div>
            </Fieldset>
          </div>
        </div>
      </div>
    </FilterProvider>
  );
}
