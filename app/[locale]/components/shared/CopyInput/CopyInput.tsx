"use client";

import { useState } from "react";
import CopyIcon from "../Icons/CopyIcon";
import CheckIcon from "../Icons/CheckIcon";

interface CopyInputProps {
  label?: string;
  value: string;
  textarea?: boolean;
}

export default function CopyInput({ label, value, textarea }: CopyInputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <div className=" flex w-full items-center  text-black">
      {label && (
        <label className="block text-sm font-medium text-stoneGray text-nowrap">
          {label}:
        </label>
      )}

      <div className="flex flex-grow   items-center rounded-xl   p-2">
        {textarea ? (
                  <textarea
                  className="flex-1 lg:text-end  text-sm  outline-none resize-none"
                  readOnly
                  value={value} rows={5}
                ></textarea>  
        ) : (

          <input
            type="text"
            value={value}
            readOnly
            className="flex-1 lg:text-end  text-sm  outline-none"
          />
        )}

        <button onClick={handleCopy} className="ml-2  transition " title="Copy">
          {copied ? (
            <CheckIcon className="h-4 w-4" />
          ) : (
            <CopyIcon className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
