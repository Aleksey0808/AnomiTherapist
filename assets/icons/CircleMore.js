import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const CircleMore = () => {
   const xml = `<svg 
   width="20" 
   height="20" 
   fill="none" 
   xmlns="http://www.w3.org/2000/svg">
   <path 
   fill-rule="evenodd" 
   clip-rule="evenodd" 
   d="M10 1.5c-4.687 0-8.5 3.813-8.5 8.5 0 4.687 3.813 8.5 8.5 8.5 4.687 0 8.5-3.813 8.5-8.5 0-4.687-3.813-8.5-8.5-8.5ZM10 20C4.486 20 0 15.514 0 10S4.486 0 10 0s10 4.486 10 10-4.486 10-10 10Z" 
   fill="#212121"/>
   <path fill-rule="evenodd" 
   clip-rule="evenodd" 
   d="M13.948 11.014a1.003 1.003 0 0 1-1.005-1c0-.553.443-1 .995-1h.01a1 1 0 1 1 0 2Zm-4.01 0a1.003 1.003 0 0 1-1.004-1c0-.553.443-1 .996-1h.008a1 1 0 1 1 0 2Zm-4.008 0a1.003 1.003 0 0 1-1.005-1c0-.553.443-1 .996-1h.009a1 1 0 1 1 0 2Z" 
   fill="#212121"/>
   </svg>`
    return <SvgCss xml={xml} />
}

export default CircleMore;