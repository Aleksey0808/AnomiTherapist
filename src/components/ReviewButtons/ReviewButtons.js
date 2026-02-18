import {
  BtnHome,
  BtnHomeText,
  BtnReview,
  BtnReviewText,
  ComplainBtn,
  ComplainBtnText
} from "./ReviewButtons.styled";
import Complain from "../../../assets/icons/Complain";

export const ButtonHome = ({text, onPress, padding}) => {
       return(
         <BtnHome 
    onPress={onPress}
    padding={padding}
    >
        <BtnHomeText>
            {text}
        </BtnHomeText>
    </BtnHome>
       )
}

export const ButtonReview = ({text, onPress, padding}) => {
    return (
        <BtnReview 
onPress={onPress}
padding={padding}
>
    <BtnReviewText>
        {text}
    </BtnReviewText>
</BtnReview>
    )
}

export const ButtonComplain = ({text, onPress}) => {
    return (
        <ComplainBtn 
onPress={onPress}
>
    <Complain/>
    <ComplainBtnText>
        {text}
    </ComplainBtnText>
</ComplainBtn>
    )
}