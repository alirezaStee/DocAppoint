import React from "react";

interface BackIconProps {
  className?: string;
}

const BackIcon: React.FC<BackIconProps> = ({ className }) => {
  return (
    <svg
      width="7"
      height="15"
      viewBox="0 0 7 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.36323 13.4573C6.65268 13.8342 6.62335 14.4115 6.29772 14.7466C5.98625 15.0671 5.51651 15.0499 5.22294 14.7179L5.18403 14.6707L0.243793 8.23662C-0.0834012 7.81048 -0.0834012 7.16677 0.243793 6.74063L5.18403 0.306528C5.47348 -0.070444 5.97209 -0.104399 6.29772 0.230687C6.60919 0.551204 6.64957 1.09327 6.39918 1.46971L6.36323 1.51998L1.97186 7.2393C1.8628 7.38134 1.8628 7.59591 1.97186 7.73795L6.36323 13.4573Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default BackIcon;
