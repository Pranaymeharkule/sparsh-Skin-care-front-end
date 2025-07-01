import * as React from "react";

const MinusIcon = ({ height = 32, width = 32, count, ...props }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
     className={ `${count == 1 ? " cursor-not-allowed" : ""}`}
    style={{ backgroundColor: count === 1 ? "#d3d3d3" : "transparent", borderRadius: "8px" }}
    {...props}
  >
    <rect x={0.5} y={0.5} width={31} height={31} rx={7.5} stroke="#FC2C6D" />
    <mask
      id="mask0_5284_1246"
      style={{ maskType: "luminance" }}
      maskUnits="userSpaceOnUse"
      x={8}
      y={7}
      width={17}
      height={17}
    >
      <path d="M24.2162 7.78418H8.64868V23.3517H24.2162V7.78418Z" fill="white" />
    </mask>
    <g mask="url(#mask0_5284_1246)">
      <path
        d="M20.3245 16.054H12.5407C12.2747 16.054 12.0542 15.8335 12.0542 15.5675C12.0542 15.3016 12.2747 15.0811 12.5407 15.0811H20.3245C20.5904 15.0811 20.811 15.3016 20.811 15.5675C20.811 15.8335 20.5904 16.054 20.3245 16.054Z"
        fill="#272727"
      />
    </g>
  </svg>
);

export default MinusIcon;
