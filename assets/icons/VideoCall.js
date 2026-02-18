import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const VideoCall = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="24"
   height="18"
   fill="none"
   viewBox="0 0 24 18"
 >
   <path
     fill="#429DF0"
     fillRule="evenodd"
     d="M5.132.25h6.757c2.826 0 4.799 1.947 4.799 4.738v8.024c0 2.79-1.973 4.738-4.799 4.738H5.132c-2.826 0-4.799-1.947-4.799-4.738V4.988C.333 2.198 2.306.25 5.132.25zm16.152 2.775a1.613 1.613 0 011.602.075c.489.307.78.84.78 1.423v8.955c0 .584-.291 1.116-.78 1.423a1.615 1.615 0 01-1.603.073l-1.728-.872a1.894 1.894 0 01-1.036-1.7V5.598c0-.725.397-1.376 1.036-1.699l1.729-.873z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default VideoCall;

