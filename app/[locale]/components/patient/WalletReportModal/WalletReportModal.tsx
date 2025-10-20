"use client";
import { useEffect, useState } from "react";
import TabsContainer from "../../doctor/Tabs/Tabs";
import MobileBasamidIcon from "../../shared/Icons/MobileBasamidIcon";
import HeartRateIcon from "../icons/HeartRateIcon";
import BackIcon from "../../shared/Icons/BackIcon";
import { addSeparator, toFarsiNumber } from "@/app/[locale]/utils/number";
import ArrowIcon from "../../shared/Icons/ArrowIcon";
import BarChartComponent from "../BarChart/BarChart";
import { useLocale, useTranslations } from "next-intl";

export interface ChartDataItem {
  name: string;
  خرید: number;
  شارژ: number;
}

interface ReportData {
  totalBalance: number;
  chartData: ChartDataItem[];
  purchaseHistory: number;
  rechargeHistory: number;
}

interface WalletReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WalletReportModal: React.FC<WalletReportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const t = useTranslations("components.patient.WalletReportModal");
  const locale = useLocale();
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchReport = async (type: "weekly" | "monthly" | "yearly") => {
    setReportData({
      totalBalance: 99999999,
      purchaseHistory: 42078,
      rechargeHistory: 19022,
      chartData: [
        {
          name: "فروردین",
          خرید: 4000878345,
          شارژ: 2400878345,
        },
        {
          name: "اردیبهشت",
          خرید: 3000878345,
          شارژ: 1398878345,
        },
        {
          name: "خرداد",
          خرید: 2000878345,
          شارژ: 9800878345,
        },
        {
          name: "تیر",
          خرید: 2780878345,
          شارژ: 3908878345,
        },
        {
          name: "مرداد",
          خرید: 1890878345,
          شارژ: 4800878345,
        },
        {
          name: "شهریور",
          خرید: 2390878345,
          شارژ: 3800878345,
        },
        {
          name: "مهر",
          خرید: 3490878345,
          شارژ: 4300878345,
        },
        {
          name: "آبان",
          خرید: 3490878345,
          شارژ: 4300878345,
        },
        {
          name: "آذر",
          خرید: 3490878345,
          شارژ: 4300878345,
        },
        {
          name: "دی",
          خرید: 3490878345,
          شارژ: 4300878345,
        },
        {
          name: "بهمن",
          خرید: 3490878345,
          شارژ: 4300878345,
        },
        {
          name: "اسفند",
          خرید: 3490878345,
          شارژ: 4300878345,
        },
      ],
    });

    // setLoading(true);
    // setError(null);
    // setReportData(null);

    // try {
    //   const res = await fetch(`/api/wallet/report?type=${type}`);
    //   if (!res.ok) throw new Error("خطا در دریافت گزارش");
    //   const data = await res.json();
    //   setReportData(data);
    // } catch (err) {
    //   setError(err instanceof Error ? err.message : "خطای ناشناخته");
    // } finally {
    //   setLoading(false);
    // }
  };

  const createTabContent = (type: "weekly" | "monthly" | "yearly") => {
    return (
      <div className="mt-5 ">
        {loading && (
          <p className="text-center text-gray-500">در حال دریافت اطلاعات...</p>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {reportData && (
          <>
            <div className="grid h-full   grid-rows-3">
              <div className=" row-span-2 max-h-screen lg:h-[350px]" dir="ltr">
                <BarChartComponent
                  data={reportData.chartData}
                  dataKey={["خرید", "شارژ"]}
                  colors={["#215B86", "#31BB80"]}
                />
              </div>
              <div className="row-span-1">
                {" "}
                <h4 className="my-1 font-bold lg:hidden">
                  {t("Overview")}
                </h4>{" "}
                <div className="flex items-center justify-evenly gap-4">
                  <div className="flex h-28 w-32 flex-col items-start justify-between  rounded-2xl bg-oceanDepth px-4 py-5 text-white  shadow-2xl lg:h-auto lg:w-auto lg:flex-row lg:items-center ">
                    <div className="flex h-5 w-5 items-center justify-center self-end rounded-full bg-white lg:order-last lg:h-8 lg:w-8 ltr:lg:ml-3 rtl:lg:mr-3">
                      <ArrowIcon />
                    </div>
                    <span className="text-xs text-stone-200 lg:text-base ltr:lg:mr-2 rtl:lg:ml-2">
                      {t("Buy")}
                    </span>
                    <span>
                      {" "}
                      {locale == "fa" || locale == "ar"
                        ? toFarsiNumber(
                            addSeparator(reportData?.purchaseHistory || "", ",")
                          )
                        : addSeparator(
                            reportData?.purchaseHistory || "",
                            ","
                          )}{" "}
                      {t("currencyTit")}
                    </span>
                  </div>
                  <div className="flex h-28 w-32 flex-col items-start justify-between  rounded-2xl bg-mintGreen px-4 py-5 text-white  shadow-2xl lg:h-auto lg:w-auto lg:flex-row lg:items-center ">
                    <div className="flex h-5 w-5 rotate-180 items-center justify-center self-end  rounded-full bg-white lg:order-last lg:h-8 lg:w-8 ltr:lg:ml-3 rtl:lg:mr-3">
                      <ArrowIcon />
                    </div>
                    <span className="text-xs text-stone-200 lg:text-base ltr:lg:mr-2 rtl:lg:ml-2 ">
                      {t("Charge")}
                    </span>
                    <span>
                      {" "}
                      {locale == "fa" || locale == "ar"
                        ? toFarsiNumber(
                            addSeparator(reportData?.rechargeHistory || "", ",")
                          )
                        : addSeparator(
                            reportData?.rechargeHistory || "",
                            ","
                          )}{" "}
                      {t("currencyTit")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  const [activeTab, setActiveTab] = useState<"weekly" | "monthly" | "yearly">(
    "weekly"
  );

  useEffect(() => {
    if (isOpen) {
      fetchReport(activeTab);
    }
  }, [activeTab, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0  top-0 z-[9999999]  flex justify-center overflow-auto bg-white ">
      <div className="flex  h-full w-full  flex-col items-center ">
      <div className="flex w-full items-center justify-between  lg:hidden">
          <MobileBasamidIcon className="rtl:mr-4 ltr:ml-4 h-10 w-6" />
          <HeartRateIcon className="ltr:rotate-180 ltr:scale-y-[-1]"/>
          </div>
        <div className="flex  w-full flex-col p-2 lg:p-10 lg:pb-0">
          {" "}
          <div className="mb-5 flex items-center justify-between">
            <div className="flex flex-col gap-y-0.5">
              <h3 className="text-xs text-stoneGray"> {t("TotalBalance")}</h3>
              <span className="text-lg font-bold ">
                {locale == "fa" || locale == "ar"
                  ? toFarsiNumber(
                      addSeparator(reportData?.totalBalance || "", ",")
                    )
                  : addSeparator(reportData?.totalBalance || "", ",")}{" "}
                {t("currencyTit")}
              </span>
            </div>
            <button onClick={onClose} className="">
              <BackIcon className="lg:h-6 lg:w-6 ltr:scale-x-[-1]" />
            </button>
          </div>
          <div className="">
            <TabsContainer
              persistInURL={false}
              initialTab={activeTab}
              tabButtonClass="text-center rounded-full bg-[#FAFAFA] px-4 py-1.5 text-sm text-stoneGray lg:px-5 py-3"
              activeTabClass="bg-oceanDepth/10 !text-oceanDepth"
              containerClass="flex items-center justify-center lg:gap-4    gap-2"
              tabs={[
                {
                  id: "weekly",
                  label: t("Weekly"),
                  content: createTabContent("weekly"),
                },
                {
                  id: "monthly",
                  label: t("Monthly"),
                  content: createTabContent("monthly"),
                },
                {
                  id: "yearly",
                  label: t("Yearly"),
                  content: createTabContent("yearly"),
                },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletReportModal;
