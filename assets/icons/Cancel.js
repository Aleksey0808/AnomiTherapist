import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Cancel = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="24"
   height="24"
   fill="none"
   viewBox="0 0 24 24"
 >
   <path
     fill="#FF5722"
     fillRule="evenodd"
     d="M6.948.332h10.115c3.955 0 6.603 2.777 6.603 6.907v9.533c0 4.118-2.648 6.894-6.603 6.894H6.948c-3.955 0-6.615-2.776-6.615-6.894V7.239c0-4.13 2.66-6.907 6.615-6.907zM15.511 15.5a1.013 1.013 0 000-1.434l-2.076-2.076L15.51 9.91a1.027 1.027 0 000-1.446 1.026 1.026 0 00-1.446 0L12 10.541 9.923 8.465a1.026 1.026 0 00-1.447 0 1.027 1.027 0 000 1.446l2.077 2.078-2.077 2.065a1.027 1.027 0 00.724 1.75c.268 0 .525-.107.723-.305L12 13.435l2.076 2.064a.96.96 0 00.712.305c.268 0 .525-.107.723-.305z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Cancel;