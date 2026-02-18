import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const PortfolioFocused = () => {
   const xml = `<svg
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="20"
      fill="none"
      viewBox="0 0 17 20"
    >
      <path
        fill="#429DF0"
        fillRule="evenodd"
        d="M13.919 5.291a5.274 5.274 0 01-5.294 5.292 5.275 5.275 0 01-5.294-5.292A5.274 5.274 0 018.625 0a5.273 5.273 0 015.294 5.291zM8.625 20c-4.338 0-8-.705-8-3.425 0-2.721 3.685-3.401 8-3.401 4.339 0 8 .705 8 3.425 0 2.721-3.685 3.401-8 3.401z"
        clipRule="evenodd"
      ></path>
    </svg>`
    return <SvgCss xml={xml} />
}

export default PortfolioFocused;