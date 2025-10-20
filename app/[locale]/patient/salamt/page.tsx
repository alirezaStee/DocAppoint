import TabsContainer from "@/app/[locale]/components/doctor/Tabs/Tabs";
import AppointmentHistory from "@/app/[locale]/components/patient/AppointmentHistory/AppointmentHistory";
import MedicalHistory from "@/app/[locale]/components/patient/MedicalHistory/MedicalHistory";
import Accordion from "@/app/[locale]/components/shared/Accordion/Accordion";
import { getTranslations } from "next-intl/server";

export default async function Page() {
  const t = await getTranslations("patient.salamt");
  return (
    <div className="py-9 lg:px-5">
      <TabsContainer
        persistInURL={true}
        tabButtonClass="text-center rounded-full  bg-[#FAFAFA] px-3 py-1.5 text-xs text-stoneGray lg:px-5 lg:py-3"
        activeTabClass="bg-oceanDepth/10 !text-oceanDepth"
        containerClass="flex items-center justify-center  gap-2 mb-4 "
        tabs={[
          {
            id: "MedicalHistory",
            label: t("MedicalHistory.title")  ,
            content: <MedicalHistory />,
          },
          {
            id: "appointmentHistory",
            label: t("appointmentHistory.title")  ,
            content: <AppointmentHistory />,
          },
        ]}
      />
    </div>
  );
}
