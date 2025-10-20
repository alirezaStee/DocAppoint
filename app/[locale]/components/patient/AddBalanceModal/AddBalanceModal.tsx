import { useState, useEffect, useRef } from "react";
import Button from "../../shared/Button/Button";
import {
  addSeparator,
  convertFarsiDigitsToEnglish,
  toFarsiNumber,
} from "@/app/[locale]/utils/number";
import Modal from "../../shared/Modal/Modal";
import { useLocale, useTranslations } from "next-intl";

interface AddBalanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: (amount: number) => void;
}

const predefinedAmounts = [100000, 200000, 300000, 400000, 500000, 600000];
const STEP = 10000; // مقدار افزایش یا کاهش

export default function AddBalanceModal({
  isOpen,
  onClose,
  onPaymentSuccess,
}: AddBalanceModalProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");

  const formatNumberToFarsi = (value: string) => {
    // ابتدا ارقام فارسی را به لاتین تبدیل می‌کنیم
    const englishValue = convertFarsiDigitsToEnglish(value);
    // حذف کاراکترهای غیر عددی
    const cleanedValue = englishValue.replace(/\D/g, "");
    if (!cleanedValue) return "";
    // افزودن جداکننده هزارگان (به کمک regex)
    const withSeparator = addSeparator(cleanedValue, " ");
    return toFarsiNumber(withSeparator);
  };

  // تبدیل ارقام فارسی (با جداکننده) به ارقام انگلیسی برای پردازش نهایی
  const convertFarsiToEnglish = (value: string) => {
    return convertFarsiDigitsToEnglish(value).replace(/\s/g, "");
  };

  // به‌روزرسانی مقدار اینپوت هنگام تغییر کاربر
  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const formatted = formatNumberToFarsi(inputValue);
    setCustomAmount(formatted);
    setSelectedAmount(null);
  };

  // دکمه افزایش
  const handleIncrease = () => {
    let currentValue = parseInt(convertFarsiToEnglish(customAmount)) || 0;
    let newValue = currentValue + STEP;
    setCustomAmount(
      locale == "fa" || locale == "ar"
        ? formatNumberToFarsi(newValue.toString())
        : newValue.toString()
    );
    setSelectedAmount(null);
  };

  // دکمه کاهش
  const handleDecrease = () => {
    let currentValue = parseInt(convertFarsiToEnglish(customAmount)) || 0;
    let newValue = currentValue - STEP;
    if (newValue < 0) newValue = 0;
    setCustomAmount(
      locale == "fa" || locale == "ar"
        ? formatNumberToFarsi(newValue.toString())
        : newValue.toString()
    );
    setSelectedAmount(null);
  };

  const handlePayment = () => {
    let amount: number | null = null;
    if (selectedAmount !== null) {
      amount = selectedAmount;
    } else {
      const englishValue = convertFarsiToEnglish(customAmount);
      amount = parseInt(englishValue);
    }
    if (!amount || isNaN(amount)) return;
    onPaymentSuccess(amount);
    onClose();
  };
  const locale = useLocale();
  const t=useTranslations("components.patient.AddBalanceModal")
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <div className="mb-6 grid grid-cols-3 gap-10">
          {predefinedAmounts.map((amount) => (
            <button
              key={amount}
              onClick={() => {
                setSelectedAmount(amount);
                setCustomAmount(
                  locale == "fa" || locale == "ar"
                    ? formatNumberToFarsi(amount.toString())
                    : amount.toString()
                );
              }}
              className={`rounded-lg border py-1 ${
                selectedAmount === amount
                  ? "bg-slate-950 text-white"
                  : "bg-stone-100 hover:bg-stone-200"
              }`}
              style={{
                direction: "ltr", // جهت ورودی از چپ به راست
                textAlign: "center", // متن در وسط قرار بگیرد
              }}
            >
              {locale == "fa" || locale == "ar"
                ? formatNumberToFarsi(amount.toString())
                : amount.toString()}
            </button>
          ))}
        </div>
        <div className="mb-6">
          <div className="flex items-center ">
            <button
              onClick={handleIncrease}
              className=" px-3 py-2 text-2xl text-oceanDepth"
            >
              +
            </button>
            <input
              type="text"
              value={customAmount}
              onChange={handleCustomAmountChange}
              className="flex-1 rounded-xl border p-2 text-center outline-none"
              placeholder={t("placeHolder")}
              style={{
                direction: "ltr", // جهت ورودی از چپ به راست
                textAlign: "center", // متن در وسط قرار بگیرد
              }}
            />
            <button
              onClick={handleDecrease}
              className="px-3 py-2 text-3xl text-oceanDepth"
            >
              -
            </button>
          </div>
        </div>
        <Button
          onClick={handlePayment}
          variant="green"
          title={t("btnTitle")}
          className="!w-full !px-6 !py-2"
        />
      </div>
    </Modal>
  );
}
