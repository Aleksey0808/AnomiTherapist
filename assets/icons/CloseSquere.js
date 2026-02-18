import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const CloseSquere = () => {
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
        d="M5.391.666h7.226c2.824 0 4.716 1.983 4.716 4.933v6.81c0 2.941-1.891 4.924-4.716 4.924H5.39c-2.825 0-4.724-1.983-4.724-4.924v-6.81c0-2.95 1.9-4.933 4.724-4.933zm6.117 10.833a.723.723 0 000-1.024l-1.483-1.483 1.483-1.484a.733.733 0 000-1.033.733.733 0 00-1.033 0L9 7.958 7.516 6.475a.733.733 0 00-1.033 0 .733.733 0 000 1.033l1.484 1.484-1.484 1.475A.733.733 0 007 11.717a.726.726 0 00.516-.218L9 10.025l1.483 1.474c.142.151.325.218.508.218a.726.726 0 00.517-.218z"
        clipRule="evenodd"
      ></path>
    </svg>`
    return <SvgCss xml={xml} />
}

export default CloseSquere;