import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Mail = (color) => {
  const focus = color.color ? '#429DF0' : '#9E9E9E';
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="20"
   height="20"
   fill='none'
   viewBox="0 0 20 20"
 >
   <path
     fill="${focus}"
     fillRule="evenodd"
     d="M14.116 2.5a4.214 4.214 0 014.218 4.208v6.584a4.215 4.215 0 01-4.218 4.208H5.884a4.214 4.214 0 01-4.217-4.208V6.708A4.209 4.209 0 015.884 2.5h8.232zm1.326 5.45l.067-.067c.199-.241.199-.591-.01-.833a.7.7 0 00-.44-.217.633.633 0 00-.468.167l-3.757 3c-.484.4-1.176.4-1.667 0l-3.75-3a.634.634 0 00-.833.058.637.637 0 00-.06.834l.11.108 3.791 2.958a2.62 2.62 0 003.258 0l3.759-3.008z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Mail;