"use client";
import React, { ReactNode } from "react";
import BackIcon from "../Icons/BackIcon";
import MobileBasamidIcon from "../Icons/MobileBasamidIcon";
import HeartRateIcon from "../../patient/icons/HeartRateIcon";
import MoblieTopHeader from "../MoblieTopHeader/MoblieTopHeader";

interface ModalButtonProps {
  icon: ReactNode;
  title: string;
  modalContent: ReactNode;
  buttonClass?: string;
  iconClass?: string;
  titleClass?: string;
}

const ModalButton: React.FC<ModalButtonProps> = ({
  icon,
  title,
  modalContent,
  buttonClass = "flex h-52 w-40 flex-col items-center justify-evenly gap-y-2 rounded-2xl bg-[#F8F8F8]",
  iconClass = "",
  titleClass = "font-bold text-oceanDepth text-xs text-nowrap",
}) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <>
      <button className={buttonClass} onClick={() => setIsModalOpen(true)}>
        <div className={iconClass}>{icon}</div>
        <div className={titleClass}>{title}</div>
      </button>

      {isModalOpen && (
        <div className="fixed bottom-0 left-0 right-0  top-0 z-[9999999]  flex justify-center overflow-auto bg-white ">
          <div className="flex  h-full w-full  flex-col items-center ">
            <MoblieTopHeader />

            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-[10%] ltr:left-5 rtl:right-5"
            >
              <BackIcon className="h-7 w-7 rounded-full p-2 shadow-md rtl:scale-x-[-1] " />
            </button>
            {modalContent}
          </div>
        </div>
      )}
    </>
  );
};
export default ModalButton;
