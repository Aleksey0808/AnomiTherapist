import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Help = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="24"
   height="24"
   fill="none"
   viewBox="0 0 24 24"
 >
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M22.792 12c0 8.093-2.699 10.791-10.792 10.791S1.21 20.093 1.21 11.999C1.209 3.906 3.907 1.208 12 1.208s10.792 2.698 10.792 10.791z"
     clipRule="evenodd"
   ></path>
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M12 16.544V12M12.006 7.917h-.01"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Help;