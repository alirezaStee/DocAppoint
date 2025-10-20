import React from "react";

interface ArrowRightIconProps {
  className?: string;
}

const ArrowRightIcon: React.FC<ArrowRightIconProps> = ({ className }) => {
  return (
    <svg
      width="19"
      height="16"
      viewBox="0 0 19 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.6855 8.10634C18.6855 7.53732 18.2436 7.07114 17.683 7.02993L17.6021 7.02697L4.53577 7.02723L8.86402 2.36286C9.27021 1.92514 9.2433 1.24225 8.80393 0.837582C8.38768 0.454216 7.75056 0.458092 7.33928 0.831746L7.2729 0.897442L1.1444 7.50171C0.827973 7.8427 0.827973 8.36998 1.1444 8.71097L7.2729 15.3152C7.67909 15.753 8.36455 15.7798 8.80393 15.3751C9.22018 14.9917 9.26623 14.3587 8.92455 13.9209L8.86402 13.8498L4.53621 9.18589L17.6021 9.1857C18.2005 9.1857 18.6855 8.70245 18.6855 8.10634Z"
        fill="#FAFAFA"
      />
    </svg>
  );
};

export default ArrowRightIcon;
