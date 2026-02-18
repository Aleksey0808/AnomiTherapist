import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Calendar = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="20"
   height="22"
   fill="none"
   viewBox="0 0 20 22"
 >
   <path
     stroke="#9E9E9E"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M.968 8.404h17.824M14.317 12.31h.01M9.88 12.31h.009M5.433 12.31h.009M14.317 16.196h.01M9.88 16.196h.009M5.433 16.196h.009M13.919 1v3.29M5.84 1v3.29"
   ></path>
   <path
     fillRule="evenodd"
     stroke="#9E9E9E"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M14.113 2.58H5.646C2.709 2.58.875 4.214.875 7.221v9.05C.875 19.326 2.709 21 5.646 21h8.458c2.946 0 4.771-1.645 4.771-4.652V7.222c.01-3.007-1.816-4.643-4.762-4.643z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Calendar;