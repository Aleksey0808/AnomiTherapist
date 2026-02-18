import styled from "styled-components/native";
import { colors } from "../../../../../utils/colors";
import { Platform, Dimensions } from "react-native";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";
const { height } = Dimensions.get("screen");

export const Img = styled.Image`
    width: ${height < 749 ? "165px" : "185px"};
    height: ${height < 749 ? "165px" : "185px"};
    margin-top: 20px;
    align-self: center;
`;

export const PasswordText = styled.Text`   
text-align: center;
font-family: Roboto-Regular;
font-size: ${height < 749 ? "14px" : "18px"};
font-weight: 500;
line-height: 25.2px; 
letter-spacing: 0.2px;
margin-top: 16px;
margin-bottom: 16px;
color: ${colors.grayScale.gray900};
`;

export const InpContainer = styled.View<{
    border: string | false | undefined;
    focus: boolean;
  }>`
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    margin-top: ${height < 749 ? "2px" : Platform.OS === "ios" ? "12px" : "10px"};
    margin-bottom: ${height < 749
      ? "2px"
      : Platform.OS === "ios"
        ? "12px"
        : "10px"};
    padding-left: ${wp("5")}px;
    padding-right: ${wp("5")}px;
    height: 60px;
    border-radius: 15px;
    background-color: ${colors.grayScale.gray50};
    ${(props) => {
      if (props.border) {
        return `
          border: 1px solid #ff1010;
          background-color: rgba(253, 36, 36, 0.08);
      `;
      } else if (props.focus) {
        return `
          border: 1px solid #429DF0;
          background-color: rgba(36, 107, 253, 0.08);
      `;
      } else {
        return `
          border: 0px;
      `;
      }
    }}
  `;

export const NewPasswordInput = styled.TextInput`
flex: 1;
padding: 0 10px 0 10px;
color:${colors.grayScale.gray900}
`;

export const FooterContainer = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: flex-end;
`;

export const ButtonView = styled.View`
  flex: 1;
  margin-top: ${height < 749
    ? "24px"
    : Platform.OS === "ios"
      ? "28px"
      : "30px"}; 
  height: 60px;
  justify-content: center;
  align-items: center;
  border-radius: 100px;
`;

export const Error = styled.Text`
  justify-content: flex-start;
  align-items: flex-start;
  font-family: Roboto-Regular;
  font-size: ${hp("1.4%")}px;
  color: ${colors.alerts_status.error};
`;

export const ErrorContainer = styled.View`
  margin-left: ${wp("8")}px;
  margin-right: ${wp("6")}px;
  justify-content: flex-start;
  align-items: flex-start;
`;