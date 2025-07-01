import React from "react";

const CircleBackground = ({ className = "", ...props }) => {
  return (
    <svg
      width="413"
      height="1064"
      viewBox="0 0 413 1064"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <circle cx="548" cy="516" r="548" fill="#C1A2AC" />
    </svg>
  );
};

export default CircleBackground;
