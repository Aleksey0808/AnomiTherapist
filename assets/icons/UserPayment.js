import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const UserPayment = () => {
   const xml = `  <svg
   xmlns="http://www.w3.org/2000/svg"
   width="24"
   height="22"
   fill="none"
   viewBox="0 0 24 22"
 >
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M22.7 14.122h-4.535a2.99 2.99 0 010-5.981h4.499M18.675 11.061h-.347M6.873 6.5h4.737"
   ></path>
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M1.166 11.295c0-7.472 2.712-9.962 10.851-9.962 8.138 0 10.85 2.49 10.85 9.962 0 7.471-2.712 9.963-10.85 9.963-8.139 0-10.851-2.492-10.851-9.963z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default UserPayment;