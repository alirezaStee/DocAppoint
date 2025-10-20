import React from "react";

interface EyeIconProps {
  className?: string;
}

const EyeIcon: React.FC<EyeIconProps> = ({ className }) => {
  return (
    <svg
      width="25"
      height="22"
      viewBox="0 0 25 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M9.00964 13.1693C8.55128 12.4994 8.29272 11.6885 8.29272 10.8188C8.29272 8.49171 10.1731 6.61133 12.5002 6.61133C14.8272 6.61133 16.7076 8.49171 16.7076 10.8188C16.7076 13.1458 14.8272 15.0262 12.5002 15.0262"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.0345 3.27349C17.0483 1.86317 14.8153 1.09924 12.5 1.09924C8.35132 1.09924 4.48468 3.54381 1.79331 7.77478C0.735564 9.43194 0.735564 12.2173 1.79331 13.8745C4.48468 18.1054 8.35132 20.55 12.5 20.55C16.6487 20.55 20.5153 18.1054 23.2067 13.8745C24.2644 12.2173 24.2644 9.43194 23.2067 7.77478"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default EyeIcon;
