"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../shared/Button/Button";
import Modal from "../../shared/Modal/Modal";
import { usePatinetContext } from "@/app/[locale]/context/patinetContext";
import { useTranslations } from "next-intl";

type PatientInfo = {
  id?: string;
  fullName?: string;
  phone?: string;
  address?: string;
  nationalID?: string;
};

interface PatientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientInfo?: PatientInfo;
  mode?: "edit" | "add";
}

export default function PatientFormModal({
  isOpen,
  onClose,
  patientInfo = {},
  mode = "add",
}: PatientFormModalProps) {
  const t = useTranslations("components.patient.PatientFormModal");
  const { refreshPatients } = usePatinetContext();

  const schema = z.object({
    fullName: z.string().min(3, t("errors.fullNameMin")),
    phone: z.string().regex(/^09\d{9}$/, t("errors.phoneInvalid")),
    address: z.string().min(5, t("errors.addressMin")),
    nationalID: z.string().regex(/^\d{10}$/, t("errors.nationalIDInvalid")),
  });


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: patientInfo.fullName || "",
      phone: patientInfo.phone || "",
      address: patientInfo.address || "",
      nationalID: patientInfo.nationalID || "",
    },
  });

  useEffect(() => {
    reset({
      fullName: mode === "edit" ? patientInfo.fullName || "" : "",
      phone: mode === "edit" ? patientInfo.phone || "" : "",
      address: mode === "edit" ? patientInfo.address || "" : "",
      nationalID: mode === "edit" ? patientInfo.nationalID || "" : "",
    });
  }, [isOpen, mode]);


  const onSubmit = (data: z.infer<typeof schema>) => {
    if (mode === "edit") {
      handleEditPatient(data);
    } else {
      handleAddPatient(data);
    }
  };

  const handleAddPatient = (data: z.infer<typeof schema>) => {
    console.log("افزودن بیمار:", data);
    // TODO: Call API to add patient
    refreshPatients();
    onClose();
  };

  const handleEditPatient = (data: z.infer<typeof schema>) => {
    console.log("ویرایش بیمار:", {
      id: patientInfo.id,
      ...data,
    });
    // TODO: Call API to edit patient
    refreshPatients();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-2xl">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col justify-center gap-y-3 p-4 lg:grid lg:grid-cols-12 lg:grid-rows-3 lg:gap-4"
        noValidate
      >
        {/* Full Name */}
        <div className="lg:order-1 lg:col-span-6">
          <label htmlFor="fullName" className="text-xs text-stoneGray">
            {t("fullName")}
          </label>
          <input
            id="fullName"
            className="w-full rounded-xl border p-2"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-xs text-red-500">{errors.fullName.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="lg:order-4 lg:col-span-6">
          <label htmlFor="phone" className="text-xs text-stoneGray">
            {t("phoneNumber")}
          </label>
          <input
            id="phone"
            className="w-full rounded-xl border p-2"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* National ID */}
        <div className="lg:order-2 lg:col-span-6">
          <label htmlFor="nationalID" className="text-xs text-stoneGray">
            {t("nationalID")}
          </label>
          <input
            id="nationalID"
            className="w-full rounded-xl border p-2"
            maxLength={10}
            {...register("nationalID")}
          />
          {errors.nationalID && (
            <p className="text-xs text-red-500">{errors.nationalID.message}</p>
          )}
        </div>

        {/* Address */}
        <div className="lg:order-3 lg:col-span-6 lg:row-span-2">
          <label htmlFor="address" className="text-xs text-stoneGray">
            {t("address")}
          </label>
          <textarea
            id="address"
            rows={4}
            className="w-full resize-none rounded-xl border p-2"
            {...register("address")}
          />
          {errors.address && (
            <p className="text-xs text-red-500">{errors.address.message}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-2 grid grid-cols-5 gap-x-5 py-3 lg:order-5 lg:col-span-6">
          <Button
            type="submit"
            variant="oceanDepth"
            title={t("submitBtnTitile")}
            className="col-span-3 max-h-10"
            padding="px-5 py-2 lg:p-0"
          />
          <Button
            type="button"
            variant="none"
            className="col-span-2 bg-[#EEE9E9] text-oceanDepth max-h-10"
            title={t("cancelBtnTitle")}
            onClick={onClose}
            padding="px-5 py-2 lg:p-0"
          />
        </div>
      </form>
    </Modal>
  );
}