import {HeaderContainer, Icon, Title} from "./MyHeader.styled";
import BackButton from "../BackButton/BackButton";

const MyHeader = ({title, backButton}) => {
  return (
    <HeaderContainer>
      {backButton ?
        <BackButton/>
        :
        <Icon source={require("../../../assets/images/logo-header.png")}/>
      }
      <Title>{title}</Title>
    </HeaderContainer>
  )
}

export default MyHeader
