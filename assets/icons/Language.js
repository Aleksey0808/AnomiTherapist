import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Language = () => {
   const xml = ` <svg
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
     d="M1.209 12c0-8.093 2.698-10.792 10.792-10.792 8.093 0 10.791 2.699 10.791 10.792S20.094 22.79 12.001 22.79C3.907 22.791 1.209 20.093 1.209 12z"
     clipRule="evenodd"
   ></path>
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="2"
     d="M15.74 14.216h.01M12.24 9.55h.01M8.728 14.216h.011"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Language;