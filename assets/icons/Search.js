import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Search = (color) => {
  const focus = color.color === 'focus' ? '#429DF0' : '#9E9E9E';
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="20"
   height="20"
   fill="none"
   viewBox="0 0 20 20"
 >
   <circle
     cx="9.806"
     cy="9.805"
     r="7.49"
     stroke="${focus}"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
   ></circle>
   <path
     stroke="${focus}"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M15.016 15.404l2.936 2.93"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Search;