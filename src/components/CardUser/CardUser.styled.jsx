import styled from "styled-components/native";
import { colors } from "../../utils/colors";
import { Platform, Dimensions } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

const { height, width } = Dimensions.get("screen");

export const Container = styled.View`
  /* flex-direction: row; */
  /* align-items: flex-start; */
  padding: ${height < 749 ? "10px" : Platform.OS === "ios" ? "14px" : "10px"};
  background-color: #fff;
  border-radius: 24px;
`;

export const Wrapper = styled.View`
  flex-direction: row;
  align-items: flex-start;
  padding-bottom: ${Platform.OS === "ios" ? "10px" : "5px"};

  border-bottom-width: 2px;
  border-color: #EEEEEE;
`;
export const AvatarDefault = styled.Image`
  align-items: center;
  justify-content: center;
  height: 110px;
  width: 110px;
  border-radius: 16px;
  margin-right: ${Platform.OS === "ios" ? "16px" : "10px"};
  background-color: ${colors.transparent.trBlue};
`;

export const InfoContainer = styled.View`
gap: ${height < 749 ? "2px" : Platform.OS === "ios" ? "4px" : "0"};
`;

export const Name = styled.Text`
  font-family: Roboto-Bold;
  font-size: ${hp("2.5%")}px;
  font-weight: 700;
  color: ${colors.grayScale.gray900};

  margin-right: 10px;
`;

export const Time = styled.Text`

`;

export const ConnectContainer = styled.View`
  width: ${wp("60%")}px;
  /* width: 100%; */
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-radius: 10px;
`;

export const Chat = styled.Text`
  font-family: Roboto-Medium;
  font-size: ${hp("2%")}px;
  font-style: normal;
  font-weight: 500;
  color: ${colors.grayScale.gray800};

`;

export const ConnectWrapper = styled.View`
  flex-direction: row;
  border-radius: 10px;

  ${props => {
 switch (props.border) {
  case "Майбутні":
    return `border: 1px solid ${colors.buttons.btnBlue};`
  case "Виконано":
    return `border: 1px solid ${colors.buttons.btnGreen};`
  case "Скасовано":
    return `border: 1px solid ${colors.buttons.btnRed};`
  default:
    break;
}
}}
`;

export const TextChat = styled.Text`
  font-family: Roboto-Medium;
  font-size: ${hp("1.9%")}px;
  font-style: normal;
  font-weight: 500;
  padding: 4px;

  ${props => {
 switch (props.border) {
  case "Майбутні":
    return `color: ${colors.buttons.btnBlue};`
  case "Виконано":
    return `color: ${colors.buttons.btnGreen};`
  case "Скасовано":
    return `color: ${colors.buttons.btnRed};`
  default:
    break;
}
}}
`;

export const ButtonWrapper = styled.View`
  flex-direction: row;
  gap: ${Platform.OS === "ios" ? "10px" : "5px"};
  padding-right: ${Platform.OS === "ios" ? "0" : "5px"};
`;

export const Button = styled.TouchableOpacity`
  width: ${height < 749 ? "50%" : "50%"};
  padding: ${height < 749 ? "6px 10px" : Platform.OS === "ios" ? "6px 16px" : "6px 16px"};
  justify-content: center;
  align-items: center;
  margin-top: ${height < 749 ? "8px" : "10px"};
  border-radius: 100px;
  border-width: 1px;
  /* border-color: ${colors.buttons.btnBlue};
  background-color: ${colors.buttons.btnBlue}; */
  ${props => {
 switch (props.border) {
  case "noBg":
    return `border-color: ${colors.buttons.btnBlue};
            background-color: ${colors.buttons.btnBlue};`
  case "bg":
    return `border-color: ${colors.buttons.btnBlue};
            background-color: ${colors.others.white};`
  case "disabled":
    return `border-color: ${colors.buttons.disabled};
            background-color: ${colors.buttons.disabled};`
            
  default:
    break;
}
}}
`;

export const ButtonText = styled.Text`
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: ${hp("2%")}px;
  letter-spacing: 0.2px;
  ${props => {
 switch (props.border) {
  case "noBg":
    return `color: ${colors.others.white};`
  case "bg":
    return `color: ${colors.buttons.btnBlue};`
            
  default:
    break;
}
}}
`;

export const Icon = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 50px;
  width: 50px;
  border-radius: 100px;
  margin-right: 14px;
  background-color: ${colors.transparent.trBlue};
`;