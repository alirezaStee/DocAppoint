
import PieChartComponent from "@/app/[locale]/components/doctor/PieChart/PieChart";
import RecommendedDoctors from "@/app/[locale]/components/patient/RecommendedDoctors/RecommendedDoctors";
import WalletCard from "@/app/[locale]/components/patient/WalletCard/WalletCard";
import DonutChart from "../../components/patient/DonutChart/DonutChart";
import SelectPatientModal from "@/app/[locale]/components/patient/SelectPatientModal/SelectPatientModal";
import visitIcon from "@/public/images/visit.svg";
import PaymentModal from "@/app/[locale]/components/patient/PaymentModal/PaymentModal";
import WelecomCart from "@/app/[locale]/components/shared/WelecomCart/WelecomCart";
import DashboardCart from "@/app/[locale]/components/doctor/DoctorDashboardCart/DoctorDashboardCart";
import Fieldset from "@/app/[locale]/components/doctor/Fieldset/Fieldset";
import RecentVisit from "@/app/[locale]/components/patient/RecentVisit/RecentVisit";
import AppointmentCard from "@/app/[locale]/components/patient/AppointmentCard/AppointmentCard";
import FullEyeIcon from "@/app/[locale]/components/shared/Icons/FullEyeIcon";
import Button from "@/app/[locale]/components/shared/Button/Button";
import { getTranslations } from "next-intl/server";
import LocaleSwitcher from "../../components/shared/LanguageSwitcher/LanguageSwitcher";
import Calendar from "../../components/patient/Calendar/Calendar";
export default async function Page() {
  const doctors = [
    {
      id: "qw1",
      photo: "",
      name: "دکتر علی رضایی",
      specialty: "قلب و عروق",
      rating: 4.5,
    },
    {
      id: "qw2",
      photo: "",
      name: "دکتر زهرا موسوی",
      specialty: "نورولوژی",
      rating: 4.8,
    },
    {
      id: "qw3",
      photo: "",
      name: "دکتر محمد کرمی",
      specialty: "داخلی",
      rating: 4.3,
    },
    {
      id: "qw4",
      photo: "",
      name: "دکتر نسرین احمدی",
      specialty: "پوست و مو",
      rating: 4.7,
    },
    {
      id: "qw5",
      photo: "",
      name: "دکتر سعید رمضانی",
      specialty: "اورژانس",
      rating: 4.6,
    },
  ];
  const lastVisit = {
    id: Math.floor(Math.random() * 10000),
    name: "5388سینا سعیدی فر",
    doctor: {
      name: "  5388سینا سعیدی فر",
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
  };
  const t = await getTranslations('patient.home');
  return (
    <div className="flex grid-cols-12 flex-col justify-between lg:grid lg:gap-5 lg:px-5 pt-9">
      <div className="col-span-8 hidden  items-center justify-between gap-3 lg:flex">
        <WelecomCart name="سعیدی فر" label="" />
        <DashboardCart
          src={visitIcon}
          alt="referrals icon"
          title={t("DashboardCartTitle")}
          number={5}
        />
      </div>

      <div className="lg:col-span-4 ">
        <WalletCard balance={25000} />
      </div>
      <div className="hidden lg:col-span-12 xl:col-span-8 lg:block">
        <Fieldset legend={t("Calendar.CalendarTitle")} showAbove="lg" className=" p-1.5 w-full h-72 max-h-72"><Calendar/></Fieldset>
      </div>
      <div className="order-last xl:order-none lg:col-span-6 xl:col-span-4  h-full">
        {" "}
        <Fieldset
          legend={t("SicknessChart.SicknessChartTitle")}
          className="w-full h-72 max-h-72 bg-white lg:shadow-lg"
          showAbove="lg"
        >
          <div className=" w-full h-72 " dir="ltr">
            <DonutChart
              data={[
                { name: "آنفولانزا", value: 30, color: "#215B86" },
                { name: "سرفه خشک", value: 25, color: "#4B99D3" },
                { name: "تب‌ و لرز", value: 20, color: "#6B46C1" },
                { name: "میگرن", value: 15, color: "#ED893E" },
                { name: "کرونا", value: 10, color: "#38A169" },
              ]}
            />
          </div>
        </Fieldset>
      </div>

      <Fieldset
        legend={t("TopDoctors.TopDoctorsTitle")}
        className="xl:col-span-8 lg:col-span-12 lg:shadow-lg"
        showAbove="lg"
      >
        <div className="">
          <RecommendedDoctors list={doctors} />
        </div>
      </Fieldset>

      <Fieldset
        legend={t("LastVisit.LastVisitTitle")}
        className="lg:col-span-6 xl:col-span-4 lg:shadow-lg"
        showAbove="lg"
      >
        <div className="hidden h-full lg:block  ">
          <AppointmentCard
            appointment={lastVisit}
            key={lastVisit.id}
            link
            href={`/patient/appointment/${lastVisit.id}`}
            basicClass="flex  justify-between h-full w-full   items-center  p-2 text-xs text-stoneGray "
            button={
              <Button
                variant="darkGreen"
                icon={<FullEyeIcon />}
                title={t("LastVisit.btnTitle")}
              />
            }
          />
        </div>
      </Fieldset>
      <SelectPatientModal />
      <PaymentModal />
    </div>
  );
}
