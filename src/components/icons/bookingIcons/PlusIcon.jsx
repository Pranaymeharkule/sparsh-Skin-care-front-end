import * as React from "react";

const PlusIcon = ({ height = 32, width = 32, count, ...props }) => (
  <svg
    width={width}
    height={height}
    className={ `${count == 4 ? " cursor-not-allowed" : ""}`}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      backgroundColor: count === 4 ? "#d3d3d3" : "transparent",
      borderRadius: "8px",
    }}
   
    {...props}
  >
    <rect x={0.5} y={0.5} width={31} height={31} rx={7.5} stroke="#FC2C6D" />
    <g clipPath="url(#clip0_5284_1255)">
      <mask
        id="mask0_5284_1255"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x={7}
        y={7}
        width={18}
        height={18}
      >
        <path d="M25 7H7V25H25V7Z" fill="white" />
      </mask>
      <g mask="url(#mask0_5284_1255)">
        <path
          d="M20.5 16.5625H11.5C11.1925 16.5625 10.9375 16.3075 10.9375 16C10.9375 15.6925 11.1925 15.4375 11.5 15.4375H20.5C20.8075 15.4375 21.0625 15.6925 21.0625 16C21.0625 16.3075 20.8075 16.5625 20.5 16.5625Z"
          fill="#272727"
        />
        <path
          d="M16 21.0625C15.6925 21.0625 15.4375 20.8075 15.4375 20.5V11.5C15.4375 11.1925 15.6925 10.9375 16 10.9375C16.3075 10.9375 16.5625 11.1925 16.5625 11.5V20.5C16.5625 20.8075 16.3075 21.0625 16 21.0625Z"
          fill="#272727"
        />
      </g>
    </g>
    <defs>
      <clipPath id="clip0_5284_1255">
        <rect width={18} height={18} fill="white" transform="translate(7 7)" />
      </clipPath>
    </defs>
  </svg>
);

export default PlusIcon;
