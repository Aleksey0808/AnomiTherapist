import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const UserNotifications = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="20"
   height="24"
   fill="none"
   viewBox="0 0 20 24"
    >
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M9.996.934c-5.174 0-7.421 4.684-7.421 7.78 0 2.315.335 1.634-.946 4.457-1.564 4.024 4.727 5.668 8.367 5.668 3.639 0 9.93-1.644 8.366-5.668-1.28-2.823-.945-2.142-.945-4.456 0-3.097-2.25-7.781-7.421-7.781z"
     clipRule="evenodd"
   ></path>
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M12.69 21.932c-1.51 1.686-3.865 1.706-5.39 0"
   ></path>
    </svg>`
    return <SvgCss xml={xml} />
}

export default UserNotifications;