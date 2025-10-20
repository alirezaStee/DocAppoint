"use client";
import Image from "next/image";
import Modal from "../../shared/Modal/Modal";
import userImage from "@/public/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg";
import { useEffect, useState } from "react";
import Cookie from "js-cookie";
import { usePatinetContext } from "@/app/[locale]/context/patinetContext";
import CheckIcon from "../../shared/Icons/CheckIcon";
import Button from "../../shared/Button/Button";
import PatientFormModal from "../PatientFormModal/PatientFormModal";
import { useTranslations } from "next-intl";
export default function SelectPatientModal({
  refresh,
  isOpen,
  onCloseAction,
}: {
  refresh?: boolean;
  isOpen?: boolean;
  onCloseAction?: () => void;
}) {
  const {
    refreshPatients,
    patients,
    isLoading,
    selectedPatient,
    setSelectedPatient,
  } = usePatinetContext();
  // const [internalShow, setInternalShow] = useState<boolean>(false);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const shouldShow = isOpen ?? (!selectedPatient && patients.length > 0);
  // useEffect(() => {
  //   if (isOpen !== undefined) return;

  //   if (!selectedPatient && patients.length > 0) {
  //     setInternalShow(true);
  //   }
  // }, [selectedPatient, patients, isOpen]);



  // const handleSelect = (patient) => {
  //   setSelectedPatient(patient);
  //   Cookie.set("selectedPatientId", patient.id);
  //   if (onCloseAction) {
  //     onCloseAction();
  //   } else {
  //     setInternalShow(false);
  //   }
  // };

  useEffect(() => {
    if (refresh) {
      refreshPatients();
    }
  }, [refresh]);

  const handleSelect = (patient) => {
    setSelectedPatient(patient);
    Cookie.set("selectedPatientId", patient.id);
    onCloseAction?.();
  };
  const t=useTranslations("components.patient.SelectPatientModal")
  return (
    <>
      <Modal
        isOpen={isOpen || (!selectedPatient && patients.length > 0)}
        onClose={() => {
          if (patients.length !== 0) {
            onCloseAction?.();
          }
        }}
      >
        <div className="flex flex-col gap-y-2 p-4 text-oceanDepth">
          {patients.map((patient) => (
            <button
              key={patient.id}
              className="flex w-full items-center  justify-between rounded-xl border-2 border-oceanDepth p-2"
              onClick={() => handleSelect(patient)}
            >
              <div className="flex items-center justify-between gap-x-2">
                <Image
                  alt=""
                  src={userImage}
                  className="size-10 rounded-full object-cover object-center "
                />
                <div>{patient.fullName}</div>
              </div>
              {selectedPatient?.id == patient.id ? <CheckIcon /> : <></>}
            </button>
          ))}
          <Button
            variant="oceanDepth"
            title={t("addBtnTitle")}
            className="mt-4"
            onClick={() => setShowAddModal(true)}
          />
        </div>
      </Modal>
      <PatientFormModal
        mode="add"
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </>
  );
}
