import React from "react";

export default function Logo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0" stopColor="#4bb5ff" />
          <stop offset="1" stopColor="#007aff" />
        </linearGradient>
      </defs>

      <rect rx="12" width="64" height="64" fill="url(#g1)"/>
      <g transform="translate(0,0)">
        <text x="50%" y="52%" textAnchor="middle" fill="white"
              fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial"
              fontWeight="700" fontSize="28" style={{ dominantBaseline: "middle" }}>
          T
        </text>
      </g>
    </svg>
  );
}
