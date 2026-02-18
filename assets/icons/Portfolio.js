import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Portfolio = (color) => {
   const xml = `<svg
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="20"
      fill="none"
      viewBox="0 0 17 20"
    >
      <path
        stroke="#9E9E9E"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M8.61 13.346c-3.868 0-7.17.585-7.17 2.927S4.72 19.22 8.61 19.22c3.867 0 7.17-.586 7.17-2.927s-3.281-2.948-7.17-2.948z"
        clipRule="evenodd"
      ></path>
      <path
        stroke="#9E9E9E"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M8.61 10.006A4.596 4.596 0 104.014 5.41a4.58 4.58 0 004.564 4.596h.032z"
        clipRule="evenodd"
      ></path>
    </svg>`
    return <SvgCss xml={xml} />
}

export default Portfolio;