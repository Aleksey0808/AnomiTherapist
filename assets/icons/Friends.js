import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Friends = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="26"
   height="22"
   fill="none"
   viewBox="0 0 26 22"
 >
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M12.968 20.763c-3.779 0-7.007-.571-7.007-2.86 0-2.29 3.207-4.282 7.007-4.282 3.779 0 7.007 1.974 7.007 4.262 0 2.288-3.207 2.88-7.007 2.88zM12.967 10.357a4.491 4.491 0 10-4.491-4.49 4.476 4.476 0 004.46 4.49h.031z"
     clipRule="evenodd"
   ></path>
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M20.422 9.124a3.385 3.385 0 00-.194-6.584M21.1 12.802c2.046 0 3.794 1.387 3.794 2.626 0 .73-.604 1.524-1.518 1.738M5.514 9.124a3.385 3.385 0 01.193-6.584M4.835 12.802c-2.046 0-3.794 1.387-3.794 2.626 0 .73.603 1.524 1.519 1.738"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Friends;