import Image from "next/image";
import Button from "../Button/Button";
import CopyInput from "../CopyInput/CopyInput";
import userImage from "@/public/images/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import PenIcon from "../Icons/PenIcon";
export default function UserPanel({
  userInfo,
  onEdit,
  handleUploadImage,
  type,
}) {
  const t = useTranslations("components.shared.UserPanel");
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      handleUploadImage(file);

      // const formData = new FormData();
      // formData.append("file", file);

      // try {
      //   const result = await fetch("https://httpbin.org/post", {
      //     method: "POST",
      //     body: formData,
      //   });

      //   const data = await result.json();

      //   console.log(data);
      // } catch (error) {
      //   console.error(error);
      // }
    }
  };
  return (
    <div className="flex w-full max-w-2xl  flex-col items-center justify-between gap-y-3 p-4 lg:gap-y-6">
      <div className="relative">
        <Image
          alt=""
          className=" size-36 rounded-full object-cover object-center"
          src={userImage}
          priority
          width={128}
          height={128}
        />

        <input
          type="file"
          id="customFileInput"
          hidden
          accept="image/*"
          onChange={handleUpload}
        />
        <label htmlFor="customFileInput">
          <PenIcon className="absolute -right-2 top-2 h-8 w-8 cursor-pointer rounded-full bg-skyBlue p-2" />
        </label>
      </div>

      <h2 className="font-bold lg:text-2xl">{userInfo?.fullName || ""}</h2>
      <div className="flex w-full flex-col justify-between gap-y-2 lg:gap-y-4">
        {type == "doctor" && (
          <CopyInput
            value={userInfo?.username || ""}
            label={t("Username")}
          />
        )}
        {type == "doctor" && (
          <CopyInput
            value={userInfo?.specialist || ""}
            label={t("Specialty")}
          />
        )}
        <CopyInput value={userInfo?.nationalID || ""} label={t("nationalID")} />
        <CopyInput value={userInfo?.phone || ""} label={t("phoneNumber")} />
        <CopyInput
          value={userInfo?.address || ""}
          label={t("address")}
          textarea
        />
      </div>
      <Button
        variant="oceanDepth"
        title={t("editBtnTitle")}
        className="w-full max-w-sm lg:mt-10"
        onClick={onEdit}
      />
    </div>
  );
}
