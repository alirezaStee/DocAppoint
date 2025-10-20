// app/patient/layout.js
import PatinetMenuBar from "@/app/[locale]/components/patient/PatientMenuBar/PatientMenuBar";
import MobileBasamidIcon from "@/app/[locale]/components/shared/Icons/MobileBasamidIcon";
import HeartRateIcon from "@/app/[locale]/components/patient/icons/HeartRateIcon";
import { PatinetContextProvider } from "../context/patinetContext";
import MoblieTopHeader from "../components/shared/MoblieTopHeader/MoblieTopHeader";

export const metadata = {
  title: "خانه",
};

export default function PatientLayout({ children }) {
  return (
    <>
      <PatinetContextProvider>
        <div className="flex h-screen flex-col">
          <MoblieTopHeader />

          <PatinetMenuBar />

          <div className="relative flex-1 ltr:lg:ml-64 rtl:lg:mr-64">
            <div className="container mx-auto  h-full  px-3 pb-20 sm:px-5 sm:pt-9 lg:p-0  xl:max-w-7xl">
              {children}
            </div>
          </div>
        </div>
      </PatinetContextProvider>
    </>
  );
}
