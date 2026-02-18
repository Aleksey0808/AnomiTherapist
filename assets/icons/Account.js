import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Account = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="24"
   height="24"
   fill="none"
   viewBox="0 0 20 20"
 >
   <path
     fill="#66BB6A"
     fillRule="evenodd"
     d="M16.177 6.506A6.153 6.153 0 0110 12.68a6.154 6.154 0 01-6.176-6.174A6.153 6.153 0 0110 .333a6.152 6.152 0 016.177 6.173zM10 23.666c-5.06 0-9.333-.822-9.333-3.995 0-3.175 4.3-3.968 9.333-3.968 5.062 0 9.334.822 9.334 3.996s-4.3 3.968-9.334 3.968z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Account;