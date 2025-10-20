import HeartRateIcon from "../../patient/icons/HeartRateIcon";
import MobileBasamidIcon from "../Icons/MobileBasamidIcon";

export default function MoblieTopHeader() {
  return (
    <div className="flex w-full items-center justify-between  py-2 lg:hidden">
      <MobileBasamidIcon className="h-10 w-6 ltr:ml-4 rtl:mr-4" />
      <HeartRateIcon className="ltr:rotate-180 ltr:scale-y-[-1]" />
    </div>
  );
}
