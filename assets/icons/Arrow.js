import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Arrow = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="8"
   height="12"
   fill="none"
   viewBox="0 0 8 14"
 >
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M1.083 1.166L6.916 7l-5.833 5.833"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Arrow;