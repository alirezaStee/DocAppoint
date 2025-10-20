import React from "react";

interface PlusIconProps {
  className?: string;
}

const PlusIcon: React.FC<PlusIconProps> = ({ className }) => {
  return (
    <svg
      width="22"
      height="23"
      viewBox="0 0 22 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.25 8.75H13.75V3.25C13.75 1.73062 12.5187 0.5 11 0.5C9.48131 0.5 8.25 1.73062 8.25 3.25V8.75H2.75C1.23131 8.75 0 9.98063 0 11.5C0 13.0194 1.23131 14.25 2.75 14.25H8.25V19.75C8.25 21.2694 9.48131 22.5 11 22.5C12.5187 22.5 13.75 21.2694 13.75 19.75V14.25H19.25C20.7687 14.25 22 13.0194 22 11.5C22 9.98063 20.7687 8.75 19.25 8.75Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default PlusIcon;
