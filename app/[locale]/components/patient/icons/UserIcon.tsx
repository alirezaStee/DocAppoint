import React from "react";

interface UserIconProps {
  className?: string;
}

const UserIcon: React.FC<UserIconProps> = ({ className }) => {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M9.31644 9.32234C11.3811 9.32234 13.0548 7.64864 13.0548 5.58402C13.0548 3.51941 11.3811 1.8457 9.31644 1.8457C7.25183 1.8457 5.57812 3.51941 5.57812 5.58402C5.57812 7.64864 7.25183 9.32234 9.31644 9.32234Z"
        stroke="currentColor"
        strokeWidth="1.1215"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.7394 16.7981C15.7394 13.9046 12.8609 11.5645 9.31696 11.5645C5.77303 11.5645 2.89453 13.9046 2.89453 16.7981"
        stroke="currentColor"
        strokeWidth="1.1215"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default UserIcon;
