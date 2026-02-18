import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const User = (color, size) => {
  const focus = color.color ? '#429DF0' : '#9E9E9E';
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="${color.size}"
   height="${color.size}"
   fill="none"
   viewBox="0 0 14 18"
 >
   <path
     fill="${focus}"
     fillRule="evenodd"
     d="M11.411 5.076A4.395 4.395 0 017 9.486a4.396 4.396 0 01-4.412-4.41A4.395 4.395 0 017 .666a4.394 4.394 0 014.411 4.41zM7 17.333c-3.615 0-6.667-.587-6.667-2.854 0-2.267 3.071-2.834 6.667-2.834 3.615 0 6.666.588 6.666 2.854 0 2.268-3.07 2.834-6.666 2.834z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default User;