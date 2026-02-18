import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Phone = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="24"
   height="24"
   fill="none"
   viewBox="0 0 24 24"
 >
   <path
     fill="#429DF0"
     fillRule="evenodd"
     d="M11.454 12.551c4.654 4.653 5.71-.73 8.673 2.232 2.857 2.856 4.499 3.428.88 7.046-.454.364-3.335 4.748-13.458-5.372C-2.575 6.335 1.806 3.452 2.17 2.998c3.628-3.628 4.19-1.977 7.047.88C12.18 6.84 6.8 7.897 11.454 12.55z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Phone;