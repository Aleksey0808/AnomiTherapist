import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Clock = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="20"
   height="20"
   fill="none"
   viewBox="0 0 20 20"
   >
   <path
     fill="#212121"
     fillRule="evenodd"
     d="M10 18.334A8.331 8.331 0 011.667 10C1.667 5.4 5.4 1.667 10 1.667A8.331 8.331 0 0118.334 10 8.326 8.326 0 0110 18.334zm2.659-5.242a.618.618 0 00.858-.217.628.628 0 00-.217-.858l-2.966-1.767V6.4a.624.624 0 10-1.25 0v4.209c0 .216.116.416.308.533l3.267 1.95z"
     clipRule="evenodd"
   ></path>
   </svg>`
    return <SvgCss xml={xml} />
}

export default Clock;

