import React from "react";

interface StarIconProps {
  className?: string;
}

const StarIcon: React.FC<StarIconProps> = ({ className ="w-5 h-5"}) => {
  return (
    <svg className={className} fill="#FFD33C" viewBox="0 0 20 20">
      <path d="M10 15l-3.3 1.7.6-3.7L4.3 9.5l3.7-.5L10 5.5l1.6 3.5 3.7.5-2.7 2.5.6 3.7L10 15z" />
    </svg>
  );
};

export default StarIcon;
