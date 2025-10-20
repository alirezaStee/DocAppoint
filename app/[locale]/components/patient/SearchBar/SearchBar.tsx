"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import MagnifyingGlassIcon from "../../doctor/Icons/MagnifyingGlassIcon";
import CheckIcon from "../../shared/Icons/CheckIcon";
import FillterIcon from "../../shared/Icons/FillterIcon";
import ArrowIcon from "../../shared/Icons/ArrowIcon";
import Modal from "../../shared/Modal/Modal";
import FilterMenu from "../FilterMenu/FilterMenu";
import { useState } from "react";

export default function SearchBar({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const params = new URLSearchParams(searchParams);
  const handleSearch = useDebouncedCallback((term) => {
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  return (
    <>
      <div className="flex w-full items-center justify-between rounded-lg  px-2 py-1 shadow-md ">
        <div className="flex flex-1 items-center gap-x-1">
          <MagnifyingGlassIcon className="  h-[18px] w-[18px]  text-oceanDepth peer-hover:text-sky-900 lg:order-1 " />
          <input
            className=" block  flex-1 text-sm outline-none  placeholder:text-xs placeholder:text-gray-500 md:placeholder:text-sm "
            placeholder={placeholder}
            onChange={(e) => handleSearch(e.target.value)}
            defaultValue={searchParams.get("query")?.toString()}
          />
        </div>
        <div
          className="border-r-2 pr-2  lg:hidden"
          onClick={() => setIsModalOpen(true)}
        >
          <FillterIcon />
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={()=>setIsModalOpen(false)}>
      <FilterMenu defaultOpen={false}/>
      </Modal>
      {/* {isModalOpen && (
        <div className="fixed inset-0 z-[99999999999] flex items-center justify-center overflow-y-auto   text-base ">
          <div
            className="absolute inset-0 -z-30 bg-white md:bg-gray-900/30"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="grid w-full max-w-md grid-rows-12 overflow-y-auto  bg-white md:rounded-xl md:shadow">
            <div className="row-span-12 flex w-full  flex-col justify-evenly ">
              <FilterMenu/>
            </div>
          </div>
        </div>
      )} */}
    </>
  );
}
