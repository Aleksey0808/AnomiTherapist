import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Password = (color) => {
  const focus = color.color ? '#429DF0' : '#9E9E9E';
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="16"
   height="18"
   fill="none"
   viewBox="0 0 16 18"
 >
   <path
     fill="${focus}"
     fillRule="evenodd"
     d="M12.603 5.163v1.278c1.435.448 2.48 1.748 2.48 3.3v4.114c0 1.92-1.592 3.478-3.556 3.478H4.474c-1.964 0-3.557-1.557-3.557-3.478V9.74c0-1.551 1.047-2.85 2.481-3.299V5.163C3.407 2.68 5.464.667 7.988.667c2.557 0 4.615 2.012 4.615 4.496zM8.005 2.116c1.719 0 3.116 1.366 3.116 3.047v1.098H4.88V5.147c.008-1.673 1.406-3.031 3.125-3.031zm.736 10.597c0 .405-.33.728-.745.728a.73.73 0 01-.737-.729v-1.838c0-.397.33-.72.737-.72.415 0 .745.323.745.72v1.838z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Password;