import React from "react";

interface PolygonIconProps {
  className?: string;
}

const PolygonIcon: React.FC<PolygonIconProps> = ({ className }) => {
  return (
    <svg
      width="10"
      height="11"
      viewBox="0 0 10 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M9 7.23205C10.3333 6.46225 10.3333 4.53775 9 3.76795L3.75 0.736859C2.41667 -0.0329409 0.75 0.929311 0.75 2.46891V8.53109C0.75 10.0707 2.41667 11.0329 3.75 10.2631L9 7.23205Z"
        fill="white"
      />
    </svg>
  );
};

export default PolygonIcon;
