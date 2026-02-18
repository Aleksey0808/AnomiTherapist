import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Profile = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="18"
   height="25"
   fill="none"
   viewBox="0 0 18 25"
 >
   <path
     stroke="#212121"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="1.5"
     d="M8.818 23.271c-4.307 0-7.985-.67-7.985-3.354s3.655-5.162 7.985-5.162c4.307 0 7.986 2.454 7.986 5.138 0 2.683-3.655 3.378-7.986 3.378zM8.81 11.036a5.118 5.118 0 10-5.118-5.117 5.1 5.1 0 005.082 5.117h.036z"
     clipRule="evenodd"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Profile;