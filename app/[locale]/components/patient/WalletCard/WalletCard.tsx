"use client";

import { useRouter } from "next/navigation";
import Button from "../../shared/Button/Button";
import EyeIcon from "../../shared/Icons/EyeIcon";
import WalletIcon from "../icons/WalletIcon";
import { useState } from "react";
import AddBalanceModal from "../AddBalanceModal/AddBalanceModal";
import WalletReportModal from "../WalletReportModal/WalletReportModal";
import { addSeparator, toFarsiNumber } from "@/app/[locale]/utils/number";
import Fieldset from "../../doctor/Fieldset/Fieldset";
import PlusIcon from "../../shared/Icons/PlusIcon";
import FullEyeIcon from "../../shared/Icons/FullEyeIcon";
import { useLocale, useTranslations } from "next-intl";

interface WalletCardProps {
  balance: number;
}
export default function WalletCard({ balance }: WalletCardProps) {
  const [showModalAddBalance, setShowModalAddBalance] = useState(false);
  const [showModalWalletReport, setShowModalWalletReport] = useState(false);
  const router = useRouter();
  const handlePaymentSuccess = (amount: number) => {
    router.push(`/payment?amount=${amount}`);
  };
  const t = useTranslations("patient.home.Wallet");
  const locale = useLocale();
  console.log(locale);
  return (
    <Fieldset
      legend={t("WalletTitle")}
      className=" lg:h-28 lg:shadow-lg"
      showAbove="lg"
    >
      <div className="lg:h-full lg:p-1">
        <div className="flex items-center justify-between gap-x-2 rounded-xl bg-[#E8FFF2] p-4 lg:h-full  lg:bg-white ">
          <span className="lg:hidden">
            <WalletIcon />
          </span>
          <div className="flex flex-1 flex-col items-center justify-center gap-y-4  lg:flex-row  lg:justify-between">
            <span className="text-xl font-bold lg:text-2xl">
              {addSeparator(balance, ",")} {t("currencyTit")}
            </span>
            <div className="flex w-full justify-between gap-x-1 lg:w-auto lg:flex-col lg:gap-y-3 ">
              <Button
                variant="green"
                onClick={() => setShowModalAddBalance(true)}
                title={t("RechargeBtnTitle")}
                icon={<PlusIcon className="text-white" />}
                className="text-nowrap !rounded-full lg:!rounded-lg"
                iconPosition={
                  locale === "fa" || locale === "ar" ? "left" : "right"
                }
                padding="px-1 py-0.5 lg:px-4 lg:py-2"
                titleClassname="text-sm font-normal"
              />
              <Button
                variant="oceanDepth"
                onClick={() => setShowModalWalletReport(true)}
                title={t("ReportBtnTitle")}
                icon={<FullEyeIcon className="text-white" />}
                className="!rounded-full lg:!rounded-lg"
                iconPosition={
                  locale === "fa" || locale === "ar" ? "left" : "right"
                }
                padding="px-4  py-0.5 lg:px-4 lg:py-2"
                titleClassname="text-sm font-normal"
              />
            </div>
          </div>
          <AddBalanceModal
            isOpen={showModalAddBalance}
            onClose={() => setShowModalAddBalance(false)}
            onPaymentSuccess={handlePaymentSuccess}
          />
          <WalletReportModal
            isOpen={showModalWalletReport}
            onClose={() => setShowModalWalletReport(false)}
          />
        </div>
      </div>
    </Fieldset>
  );
}
