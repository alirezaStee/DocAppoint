"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import MobileBasamidIcon from "../../shared/Icons/MobileBasamidIcon";
import HeartRateIcon from "../icons/HeartRateIcon";
import { addSeparator, toFarsiNumber } from "@/app/[locale]/utils/number";
import Button from "../../shared/Button/Button";
import PaymentModalSvg1 from "../icons/paymentSvgs/PaymentModalSvg1";
import PaymentModalSvg2 from "../icons/paymentSvgs/PaymentModalSvg2";
import PaymentModalSvg3 from "../icons/paymentSvgs/PaymentModalSvg3";
import PaymentModalSvg4 from "../icons/paymentSvgs/PaymentModalSvg4";
import PaymentModalSvg5 from "../icons/paymentSvgs/PaymentModalSvg5";
import PaymentModalSvg6 from "../icons/paymentSvgs/PaymentModalSvg6";
import { useTranslations } from "next-intl";
import { toPng } from "html-to-image";
import DownloadIcon from "../../shared/Icons/DownloadIcon";
import ShareIcon from "../../shared/Icons/ShareIcon";
import {
  WhatsappShareButton,
  TelegramShareButton,
  FacebookShareButton,
  TwitterShareButton,
  EmailShareButton,
  WhatsappIcon,
  TelegramIcon,
  FacebookIcon,
  TwitterIcon,
  EmailIcon,
} from "react-share";
export default function PaymentModal() {
  const t = useTranslations("components.patient.PaymentModal");
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState<boolean>(false);
  const [info, setInfo] = useState<null | {
    date: Date;
    amount: number;
    refId: number;
    userName: string;
    authority: number;
    paymentGeteway: string;
  }>(null);
  const receiptRef = useRef<HTMLDivElement>(null);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const authority = searchParams.get("Authority");
  const status = searchParams.get("status");
  const params = new URLSearchParams(searchParams);
  useEffect(() => {
    if (!status || !authority) return;

    // const verifyPayment = async () => {
    //   try {
    //     const res = await fetch("", {
    //       method: "POST",
    //       body: JSON.stringify({
    //         authority,
    //         status,
    //       }),
    //     });
    //     const data = await res.json();
    //     setInfo(data);
    //     setOpen(true);
    //   } catch (error) {}
    // };
    // verifyPayment();
    setInfo({
      date: new Date(),
      amount: 28000,
      refId: 552598841,
      userName: "سینا سعیدی فر",
      authority: 4513161848745,
      paymentGeteway: "شاپرک",
    });
    setOpen(true);
  }, [status, authority]);

  const handleCloseModal = () => {
    params.delete("Authority");
    params.delete("status");
    router.replace(`home?${params.toString()}`);
  };

  const onDownloadClick = useCallback(() => {
    if (receiptRef.current === null) {
      return;
    }

    toPng(receiptRef.current, { cacheBust: true })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "my-image-name.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.log(err);
      });
  }, [receiptRef]);
  const getShareText = useCallback(() => {
    if (!info) return t("DefaultShareText");

    return `${addSeparator(info.amount, ",")} ${t("currencyTit")}
${t("ReferenceCode")}: ${info.refId}
${t("PaymentTime")}: ${info.date.toLocaleDateString("fa-IR")}`;
  }, [info, t]);
  const generateShareImage = useCallback(async () => {
    if (!receiptRef.current) return null;

    try {
      const dataUrl = await toPng(receiptRef.current, {
        pixelRatio: 2,
        backgroundColor: "#ffffff",
      });
      return dataUrl;
    } catch (error) {
      console.error("Error generating image:", error);
      return null;
    } finally {
    }
  }, []);

  // Prepare for sharing
  const prepareShare = useCallback(async () => {
    const imageData = await generateShareImage();
    if (imageData) {
      setImageUrl(imageData);
      setShowShareOptions(true);
    }
  }, [generateShareImage]);
  if (!status || !authority || !info) return null;
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[99999999999] flex items-center justify-center overflow-hidden  text-base ">
          <div
            className="absolute inset-0 -z-30 bg-white md:bg-gray-900/30"
            onClick={() => handleCloseModal()}
          ></div>
          <div className="grid w-full max-w-md grid-rows-12 overflow-hidden bg-white md:rounded-xl md:shadow">
            <div className="row-span-1 flex items-center justify-between sm:hidden ">
              <MobileBasamidIcon className="mr-4 h-10 w-6" />
              <HeartRateIcon />
            </div>
            <div className="row-span-12 flex w-full  flex-col justify-evenly ">
              <div ref={receiptRef} className="bg-white">
                <div className="relative flex items-center justify-center   p-14">
                  <div className="absolute  inset-0 ">
                    <PaymentModalSvg1 className="absolute bottom-2 left-2 h-8 w-8" />
                    <PaymentModalSvg1 className="absolute bottom-14 left-10 h-8 w-8 md:bottom-14 md:left-14" />
                    <PaymentModalSvg1 className="absolute bottom-28 left-1/3 h-8 w-8" />
                    <PaymentModalSvg1 className="absolute bottom-5 left-1/2 h-8 w-8" />
                    {/*  */}
                    <PaymentModalSvg2
                      className={`absolute right-28 top-4 h-10  w-10 ${
                        status == "success"
                          ? "text-mintGreen"
                          : "text-coralPink"
                      } md:right-40 md:top-4`}
                    />
                    <PaymentModalSvg2
                      className={`absolute right-8 top-1/3 h-10 w-10 rotate-90 ${
                        status == "success"
                          ? "text-mintGreen"
                          : "text-coralPink"
                      } `}
                    />
                    {/*  */}
                    <PaymentModalSvg3
                      className={`absolute left-4 top-9 h-6 w-6 -rotate-45 ${
                        status == "success"
                          ? "text-mintGreen"
                          : "text-coralPink"
                      }`}
                    />
                    <PaymentModalSvg3
                      className={`absolute left-20 top-7 h-8  w-8 ${
                        status == "success"
                          ? "text-mintGreen"
                          : "text-coralPink"
                      }`}
                    />
                    <PaymentModalSvg3
                      className={`absolute bottom-8 left-24 h-6 w-6 -rotate-45 ${
                        status == "success"
                          ? "text-mintGreen"
                          : "text-coralPink"
                      }`}
                    />
                    <PaymentModalSvg3
                      className={`absolute bottom-3 right-24 h-6  w-6 ${
                        status == "success"
                          ? "text-mintGreen"
                          : "text-coralPink"
                      } md:bottom-6 md:right-32`}
                    />
                    {/*  */}
                    <PaymentModalSvg4
                      className={`absolute bottom-4 right-5 h-8 w-8 rotate-180 ${
                        status == "success"
                          ? "text-mintGreen"
                          : "text-coralPink"
                      } `}
                    />
                    <PaymentModalSvg4
                      className={`absolute right-20 top-1/3 h-8 w-8 ${
                        status == "success"
                          ? "text-mintGreen"
                          : "text-coralPink"
                      } `}
                    />
                    {/*  */}
                    <PaymentModalSvg5
                      className={`absolute bottom-7 left-32 h-6 w-6  `}
                    />
                    <PaymentModalSvg5
                      className={`absolute right-20 top-6 h-6 w-6  `}
                    />
                    <PaymentModalSvg5
                      className={`absolute bottom-10 right-24 h-6 w-6 rotate-45  `}
                    />
                    {/*  */}
                    <PaymentModalSvg6
                      className={`absolute bottom-3 right-14  h-8 w-8 md:bottom-3 md:left-40  ${
                        status == "success"
                          ? "text-mintGreen"
                          : "text-coralPink"
                      }`}
                    />
                  </div>
                  <div
                    className={`relative rounded-lg px-4  py-3 text-white  ${
                      status == "success" ? "bg-mintGreen" : "bg-coralPink"
                    }`}
                  >
                    {status == "success"
                      ? t("status.Success")
                      : t("status.Failed")}
                  </div>
                </div>
                <div className="  text-right text-xs last:divide-none">
                  <div
                    className={`flex ${
                      status == "success"
                        ? "odd:bg-mintGreen/30"
                        : "odd:bg-coralPink/30"
                    } justify-between px-4  py-3 font-medium `}
                  >
                    <span className="text-gray-600">{t("PaymentTime")}</span>
                    <span>{info.date.toLocaleString()}</span>
                  </div>
                  <div
                    className={`flex ${
                      status == "success"
                        ? "odd:bg-mintGreen/30"
                        : "odd:bg-coralPink/30"
                    } justify-between px-4  py-3 font-medium `}
                  >
                    <span className="text-gray-600">{t("ReferenceCode")}</span>
                    <span>{info.refId}</span>
                  </div>
                  <div
                    className={`flex ${
                      status == "success"
                        ? "odd:bg-mintGreen/30"
                        : "odd:bg-coralPink/30"
                    } justify-between px-4  py-3 font-medium `}
                  >
                    <span className="text-gray-600">
                      {t("ReferenceNumber")}
                    </span>
                    <span>{info.authority}</span>
                  </div>
                  <div
                    className={`flex ${
                      status == "success"
                        ? "odd:bg-mintGreen/30"
                        : "odd:bg-coralPink/30"
                    } justify-between px-4  py-3 font-medium `}
                  >
                    <span className="text-gray-600">{t("Payer")}</span>
                    <span>{info.userName}</span>
                  </div>
                  <div
                    className={`flex ${
                      status == "success"
                        ? "odd:bg-mintGreen/30"
                        : "odd:bg-coralPink/30"
                    } justify-between px-4  py-3 font-medium `}
                  >
                    <span className="text-gray-600">{t("PaymentGateway")}</span>
                    <span>{info.paymentGeteway}</span>
                  </div>
                  <div
                    className={`flex ${
                      status == "success"
                        ? "odd:bg-mintGreen/30"
                        : "odd:bg-coralPink/30"
                    } justify-between px-4  py-3 font-medium `}
                  >
                    <span className="text-gray-600">{t("AmountPaid")}</span>
                    <span>
                      {addSeparator(info.amount, ",")}
                      {t("currencyTit")}
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-6 p-6 text-sm">
                <div className="flex items-center justify-between gap-x-5">
                  <Button
                    variant="skyBlue"
                    title={t("ShareBtnTitle")}
                    icon={<ShareIcon />}
                    onClick={() => setShowShareOptions((prev) => !prev)}
                    className="w-full"
                  />
                  <Button
                    variant="skyBlue"
                    title={t("SavetoGalleryBtnTitle")}
                    icon={<DownloadIcon />}
                    onClick={() => onDownloadClick()}
                    className="w-full"
                  />
                </div>
                <Button
                  variant="oceanDepth"
                  title={t("ContinueBtnTitle")}
                  onClick={() => handleCloseModal()}
                  className="w-full"
                />

                {showShareOptions && (
                  <div className="fixed inset-0 z-[999999999999] flex items-center justify-center bg-black/50">
                    <div
                      className="relative w-full max-w-xs rounded-xl bg-white p-6"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => setShowShareOptions(false)}
                        className="absolute left-4 top-4 text-gray-500 hover:text-gray-700"
                      >
                        ✕
                      </button>

                      <h3 className="mb-4 text-center text-lg font-bold">
                        {t("ShareOptionsTitle")}
                      </h3>

                      <div className="mb-6 flex justify-center gap-4">
                        <WhatsappShareButton
                          title={getShareText()}
                          url={imageUrl || window.location.href}
                          separator=" :: "
                        >
                          <WhatsappIcon size={40} round />
                        </WhatsappShareButton>

                        <TelegramShareButton
                          title={getShareText()}
                          url={imageUrl || window.location.href}
                        >
                          <TelegramIcon size={40} round />
                        </TelegramShareButton>

                        <FacebookShareButton
                          title={getShareText()}
                          url={imageUrl || window.location.href}
                        >
                          <FacebookIcon size={40} round />
                        </FacebookShareButton>

                        <TwitterShareButton
                          title={getShareText()}
                          url={imageUrl || window.location.href}
                        >
                          <TwitterIcon size={40} round />
                        </TwitterShareButton>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
