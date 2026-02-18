import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const InfoCircle = () => {
   const xml = `<svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 18 18"
    >
      <path
        fill="#212121"
        fillRule="evenodd"
        d="M.667 9C.667 4.4 4.4.665 9 .665A8.332 8.332 0 0117.333 9 8.33 8.33 0 019 17.333 8.336 8.336 0 01.667 8.999zm7.6-3.159c0-.4.333-.733.733-.733.4 0 .725.334.725.733v3.683c0 .401-.325.725-.725.725a.732.732 0 01-.733-.725V5.841zm.741 7.06a.734.734 0 01-.733-.734c0-.4.325-.725.725-.725.408 0 .733.325.733.725 0 .4-.325.733-.725.733z"
        clipRule="evenodd"
      ></path>
    </svg>`
    return <SvgCss xml={xml} />
}

export default InfoCircle;