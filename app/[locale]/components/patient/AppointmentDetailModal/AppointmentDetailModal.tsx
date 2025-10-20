import {
  addSeparator,
  formatRemainingTime,
  toFarsiNumber,
} from "@/app/[locale]/utils/number";
import Button from "../../shared/Button/Button";
import Modal from "../../shared/Modal/Modal";
import { Appointment } from "../AppointmentHistory/AppointmentHistory";
import { useLocale, useTranslations } from "next-intl";

interface AppointmentDetailModalProps {
  appointment: Appointment | null;
  isOpen: boolean;
  onClose: () => void;
  btn: React.ReactNode;
  remainingTime?: boolean;
}
export default function AppointmentDetailModal({
  appointment,
  isOpen,
  onClose,
  btn,
  remainingTime = false,
}: AppointmentDetailModalProps) {
  const currentDate = new Date(); // دریافت تاریخ فعلی
  currentDate.setDate(currentDate.getDate() + 2); // اضافه کردن 2 روز
  currentDate.setHours(currentDate.getHours() + 5); // اضافه کردن 5 ساعت
  const t = useTranslations("components.patient.AppointmentDetailModal");
  const locale = useLocale();
  return (
    <div>
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className=" overflow-hidden   bg-white ">
          <div className="  text-right text-xs last:divide-none">
            <div className="flex  justify-between px-4  py-4 font-medium odd:bg-gray-100">
              <span className="text-gray-600">{t("PatientName")}</span>
              <span>{appointment?.name}</span>
            </div>
            <div className="flex  justify-between px-4 py-3 odd:bg-gray-100">
              <span className="text-gray-600">{t("doctorsName")}</span>
              <span>{appointment?.doctor.name}</span>
            </div>
            <div className=" flex  justify-between px-4  py-3 odd:bg-gray-100">
              <span className="text-gray-600">{t("appointment")}</span>
              <span>{appointment?.appointmentNumber}</span>
            </div>
            <div className="flex justify-between px-4 py-3 odd:bg-gray-100">
              <span className="text-gray-600">{t("visitTime")}</span>
              <span>{appointment?.appointmentDate}</span>
            </div>
            <div className="flex justify-between px-4  py-3 odd:bg-gray-100">
              <span className="text-gray-600">{t("visitDate")}</span>
              <span>{appointment?.appointmentTime}</span>
            </div>
            <div className="flex justify-between px-4 py-3 odd:bg-gray-100">
              <span className="text-gray-600">{t("regularcheckUp.title")}</span>
              <span>
                {appointment?.isRecurring == true
                  ? t("regularcheckUp.yes")
                  : t("regularcheckUp.no")}
              </span>
            </div>
            {appointment?.isRecurring == true ? (
              <div className="flex justify-between px-4  py-3 odd:bg-gray-100">
                <span className="text-gray-600">{t("howOften")}</span>
                <span>{appointment.recurrenceInterval}</span>
              </div>
            ) : (
              <></>
            )}

            <div className="flex justify-between px-4 py-3 odd:bg-gray-100">
              <span className="text-gray-600">{t("amountPaid")}</span>
              <span>
                {toFarsiNumber(
                  addSeparator(appointment?.paymentAmount || 0, ",")
                )}{" "}
                {t("currencyTit")}
              </span>
            </div>
            {remainingTime &&
              formatRemainingTime(
                currentDate || "",
                locale as "fa" | "en" | "ar"
              ) && (
                <div className="px-4 py-4 text-center text-xs text-blue-600 odd:bg-gray-100">
                  {formatRemainingTime(
                    currentDate || "",
                    locale as "fa" | "en" | "ar"
                  )}
                </div>
              )}

            <div className="mb-2 flex justify-center px-2">{btn}</div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
