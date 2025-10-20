import RadiologyItem from "../../doctor/RadiologyItem/RadiologyItem";
import Accordion from "../../shared/Accordion/Accordion";
import { CTScanMeta } from "../../doctor/RadiologyCarousel/RadiologyCarousel";
import TabsContainer from "../../doctor/Tabs/Tabs";
import { getTranslations } from "next-intl/server";

// async function getRadiologyData() {
//     const res = await fetch('http://localhost:3000/api/radiology');
//     if (!res.ok) throw new Error('Failed to fetch radiology data');
//     return res.json();
//   }

//   async function getLabData() {
//     const res = await fetch('http://localhost:3000/api/labs');
//     if (!res.ok) throw new Error('Failed to fetch lab data');
//     return res.json();
//   }
export type Scan = {
  id: string;
  date: string;
  thumbnailUrl?: string;
};
export default async function MedicalHistory() {
  const t = await getTranslations("patient.salamt.MedicalHistory");
  // const [scans, labs] = await Promise.all([
  //     getRadiologyData(),
  //     getLabData()
  //   ]);

  const scans: Scan[] = [];
  const labs = [
    { id: "1", date: "1401/01/01" },
    { id: "2", date: "1401/01/01" },
    { id: "3", date: "1401/01/01" },
    { id: "4", date: "1401/01/01" },
  ];

  const accordionItems = [
    {
      label: t("labTitle"),
      id: "labs",
      content: (
        <div className="  grid grid-cols-1 items-center gap-5 p-4 sm:grid-cols-2  lg:grid-cols-3 lg:gap-4 lg:rounded-lg lg:border lg:border-lavenderMist xl:grid-cols-4">
          {labs.length > 0 ? (
            labs.map((lab) => (
              <div key={lab.id} className="">
                <RadiologyItem
                  //   type="lab"
                  scanId={lab.id}
                  date={lab.date}

                  //   thumbnail={lab.thumbnailUrl}
                />
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 ">{t("emptyLabDes")}</div>
          )}
        </div>
      ),
    },
    {
      label: t("radiologyTitle"),
      id: "radiolgy",
      content: (
        <div className="grid grid-cols-1 items-center gap-5 p-4 sm:grid-cols-2  lg:grid-cols-3 lg:gap-4 lg:rounded-lg lg:border lg:border-lavenderMist xl:grid-cols-4">
          {scans.length > 0 ? (
            scans.map((scan) => (
              <div key={scan.id}>
                <RadiologyItem
                  //   type="scan"
                  scanId={scan.id}
                  date={scan.date}
                  //   thumbnail={scan.thumbnailUrl}
                />
              </div>
            ))
          ) : (
            <div className=" col-span-full text-center  text-gray-500">
              {t("emptyRadiologyDes")}
            </div>
          )}
        </div>
      ),
    },
  ];
  return (
    <div>
      <div className="lg:hidden">
        <Accordion items={accordionItems} defaultOpenFirst></Accordion>
      </div>

      <div className="hidden lg:block">
        <TabsContainer
          tabs={accordionItems}
          containerClass="flex justify-center "
          tabButtonClass="mx-1 px-5 py-2 text-sm  font-medium"
          activeTabClass="-mb-[2px] rounded-tl-xl  rounded-tr-xl border border-lavenderMist border-b-white border-b-4 p-1  text-oceanDepth"
        />
      </div>
    </div>
  );
}
