"use client";
import SelectPatientModal from "@/app/[locale]/components/patient/SelectPatientModal/SelectPatientModal";
import Image from "next/image";
import userImage from "@/public/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg";
import { useEffect, useState } from "react";
import CopyInput from "@/app/[locale]/components/shared/CopyInput/CopyInput";
import Button from "@/app/[locale]/components/shared/Button/Button";
import { usePatinetContext } from "@/app/[locale]/context/patinetContext";
import PatientFormModal from "@/app/[locale]/components/patient/PatientFormModal/PatientFormModal";
import LocaleSwitcher from "../../components/shared/LanguageSwitcher/LanguageSwitcher";
import UserPanel from "../../components/shared/UserPanel/UserPanel";

export default function Page() {
  const { selectedPatient, patients, setSelectedPatient } = usePatinetContext();
  const [showSelectModal, setShowSelectModal] = useState<boolean>(
    selectedPatient ? false : true
  );
  const [showEditModal, setShowEditModal] = useState<boolean>(false);

  const count = patients.length;
  const idx = patients.findIndex((p) => p.id === selectedPatient?.id);
  const prevPatient = patients[(idx - 1 + count) % count];
  const nextPatient = patients[(idx + 1) % count];

  // useEffect(() => {
  // fetch PatientsInfo
  //   const data = [
  //     {
  //       id: "sdkjfh",
  //       fullName: "سینا سعیدی فر",
  //       phone: "09133409988",
  //       address:
  //         "این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است",
  //       nationalID: "2981140666",
  //     },
  //     {
  //       id: "werf3274ryuf983he",
  //       fullName: "سینا سعیدی فر 1 ",
  //       phone: "09133409999",
  //       address:
  //         "این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است",
  //       nationalID: "2981140666",
  //     },
  //     {
  //       id: "39ruefihsdjz",
  //       fullName: "سینا سعیدی فر 2",
  //       phone: "09133409922",
  //       address:
  //         "این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است",
  //       nationalID: "2981140666",
  //     },
  //   ];
  //   setPatientsInfo(data);
  //   setSelectedPatient(data[0]);
  // }, []);
  // useEffect(()=>{
  //   setShowSelectModal(true)
  // },[])
  return (
    <>
      <div className="hidden h-full w-full items-center justify-items-center lg:grid ">
        {count === 1 ? (
          // فقط یک بیمار
          <>
            {" "}
            <UserPanel
              userInfo={selectedPatient}
              onEdit={() => setShowEditModal(true)}
              type={"patient"}
              handleUploadImage={() => {}}
            />
          </>
        ) : count === 2 ? (
          <div className="flex w-full gap-x-5">
            {/* <button
              onClick={() => setSelectedPatient(nextPatient)}
              className="rtl:mr-4 ltr:ml-4 text-3xl font-bold text-gray-500 hover:text-gray-700"
            >
              ‹
            </button> */}

            <div className="flex flex-1 justify-center">
              {" "}
              <UserPanel
                userInfo={selectedPatient}
                onEdit={() => setShowEditModal(true)}
                type={"patient"}
                handleUploadImage={() => {}}
              />
            </div>
            <div className="flex items-center">
              <Image
                src={userImage}
                alt={nextPatient?.fullName || ""}
                width={100}
                height={100}
                className="size-24 cursor-pointer rounded-full object-cover object-center opacity-65"
                onClick={() => setSelectedPatient(nextPatient)}
              />
            </div>
            <button
              onClick={() => setSelectedPatient(nextPatient)}
              className="text-3xl font-bold text-gray-500 hover:text-gray-700 ltr:mr-4 rtl:ml-4"
            >
              ›
            </button>
          </div>
        ) : (
          <div className="flex w-full gap-x-5">
            <button
              onClick={() => setSelectedPatient(prevPatient)}
              className="text-3xl font-bold text-gray-500 hover:text-gray-700 ltr:ml-4 rtl:mr-4"
            >
              ‹
            </button>
            <div className="flex items-center">
              <Image
                src={userImage}
                alt={prevPatient?.fullName || ""}
                width={100}
                height={100}
                className="size-24 cursor-pointer rounded-full object-cover object-center opacity-65"
                onClick={() => setSelectedPatient(prevPatient)}
              />
            </div>
            <div className="flex flex-1 justify-center">
              {" "}
              <UserPanel
                userInfo={selectedPatient}
                onEdit={() => setShowEditModal(true)}
                type={"patient"}
                handleUploadImage={() => {}}
              />
            </div>
            <div className="flex items-center">
              <Image
                src={userImage}
                alt={nextPatient?.fullName || ""}
                width={100}
                height={100}
                className="size-24 cursor-pointer rounded-full object-cover object-center opacity-65"
                onClick={() => setSelectedPatient(nextPatient)}
              />
            </div>

            <button
              onClick={() => setSelectedPatient(nextPatient)}
              className="text-3xl font-bold text-gray-500 hover:text-gray-700  ltr:mr-4 rtl:ml-4"
            >
              ›
            </button>
          </div>
        )}
      </div>
      <div className=" w-full  lg:hidden lg:flex-row">
        <button
          type="button"
          className={`flex w-full items-center justify-between rounded-xl   bg-forsetGreen px-4 py-3 text-xs text-white shadow-sm focus:outline-none `}
          onClick={() => {
            setShowSelectModal(true);
          }}
        >
          {selectedPatient?.fullName}
          <span className="float-right">▼</span>
        </button>
        <UserPanel
          userInfo={selectedPatient}
          onEdit={() => setShowEditModal(true)}
          type={"patient"}
          handleUploadImage={() => {}}
        />
      </div>
      {/* <div className="absolute bottom-0 lg:bottom-10 lg:rtl:left-16 lg:ltr:right-16"> 
        <LocaleSwitcher/>
      </div> */}
      <SelectPatientModal
        isOpen={showSelectModal}
        onCloseAction={() => setShowSelectModal(false)}
      />
      {selectedPatient && (
        <PatientFormModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          patientInfo={selectedPatient}
          mode="edit"
        />
      )}
    </>
  );
}
