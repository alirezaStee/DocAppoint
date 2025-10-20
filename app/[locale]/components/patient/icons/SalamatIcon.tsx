import React from "react";

interface SalamatIconProps {
  className?: string;
}

const SalamatIcon: React.FC<SalamatIconProps> = ({ className }) => {
  return (
    <svg
      width="51"
      height="52"
      viewBox="0 0 51 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M28.6493 0.771484H26.9354V24.8361H51V23.1222C51 10.7978 40.9737 0.771484 28.6493 0.771484ZM30.3632 21.4055V4.27471C39.4311 5.09416 46.6748 12.3355 47.494 21.4055H30.3632ZM24.0646 7.05672H22.3507C10.0263 7.05672 0 17.0831 0 29.4074C0 41.7318 10.0263 51.7581 22.3507 51.7581C34.675 51.7581 44.7014 41.7318 44.7014 29.4074V27.6935H24.0646V7.05672ZM41.1927 31.1213C40.325 40.7542 32.2057 48.3303 22.348 48.3303C11.9144 48.3303 3.42507 39.841 3.42507 29.4074C3.42507 19.5525 10.9985 11.4327 20.6341 10.5627V31.1213H41.1927Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default SalamatIcon;
