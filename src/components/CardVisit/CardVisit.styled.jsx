import styled from "styled-components/native";
import { colors } from "../../utils/colors";
import { Platform, Dimensions } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

const { height } = Dimensions.get("screen");

export const Container = styled.View`
  /* flex-direction: row; */
  /* align-items: flex-start; */
  margin-bottom: ${height < 749 ? "10px" : "20px"};
  padding: ${height < 749 ? "8px" : Platform.OS === "ios" ? "16px" : "12px"};
  background-color: #fff;
  border-radius: 24px;
`;

export const Wrapper = styled.View`
  flex-direction: row;
  align-items: flex-start;
  padding-bottom: 15px;

  border-bottom-width: 2px;
  border-color: #EEEEEE;
`;
export const AvatarDefault = styled.Image`
  align-items: center;
  justify-content: center;
  height: 110px;
  width: 110px;
  border-radius: 16px;
  margin-right: 16px;
  background-color: ${colors.transparent.trBlue};
`;

export const InfoContainer = styled.View`
gap: ${height < 749 ? "8px" : Platform.OS === "ios" ? "14px" : "10px"};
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
  flex-direction: row;
  align-items: center;
  /* justify-content: center; */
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

export const Button = styled.TouchableOpacity`
  width: 100%;
  padding: 6px 16px;
  justify-content: center;
  align-items: center;
  margin-top: 15px;
  border-radius: 100px;
  border-width: 1px;
  border-color: ${colors.buttons.btnBlue};
  background-color: ${colors.buttons.btnBlue};
`;

export const ButtonText = styled.Text`
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: ${hp("2%")}px;
  letter-spacing: 0.2px;
  /* text-shadow: 4px 8px 24px rgba(36, 107, 253, 0.25); */
  color: ${colors.others.white};
`;
