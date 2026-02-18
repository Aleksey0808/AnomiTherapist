import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Favorites = (size, color) => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="${size.size}"
   height="${size.size}"
   fill="${size.color}"
   viewBox="0 0 28 28"
 >
   <path
     fillRule="evenodd"
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M3.35 13.531C2.1 9.623 3.563 5.156 7.666 3.834A7.008 7.008 0 0114 4.898c1.698-1.312 4.168-1.756 6.323-1.064 4.104 1.322 5.576 5.789 4.325 9.697C22.7 19.726 14 24.498 14 24.498s-8.636-4.7-10.65-10.967z"
     clipRule="evenodd"
   ></path>
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M18.667 7.817a3.245 3.245 0 012.236 2.825"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Favorites;