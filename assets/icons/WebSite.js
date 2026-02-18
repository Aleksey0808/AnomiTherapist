import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const WebSite = () => {
   const xml = `<svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="none"
      viewBox="0 0 22 22"
    >
      <path
        stroke="#429DF0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M11 21c5.523 0 10-4.477 10-10S16.523 1 11 1 1 5.477 1 11s4.477 10 10 10z"
      ></path>
      <path
        stroke="#429DF0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7 11c0 5.523 1.79 10 4 10s4-4.477 4-10-1.79-10-4-10-4 4.477-4 10zM1 11h20"
      ></path>
    </svg>`
    return <SvgCss xml={xml} />
}

export default WebSite;