import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Out = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="26"
   height="24"
   fill="none"
   viewBox="0 0 26 24"
 >
   <path
     stroke="#FF5722"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M24.423 12.141H10.375M21.009 8.738l3.416 3.402-3.416 3.402M18.087 6.901c-.385-4.176-1.948-5.693-8.167-5.693-8.284 0-8.284 2.695-8.284 10.792 0 8.096 0 10.791 8.284 10.791 6.219 0 7.782-1.516 8.167-5.693"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Out;