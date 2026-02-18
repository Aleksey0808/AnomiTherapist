import styled from "styled-components/native";
import { Dimensions, Platform } from "react-native";
import { colors } from "../../../../../utils/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const { height } = Dimensions.get("screen");


export const ImageContainer = styled.View`
  align-items: center;
  justify-content: center;
  margin-top: ${height < 749 ? "10px" : "20px"};
`;

export const Circle = styled.View<{
  width: string;
  height: string;
  bgColor: string;
}>`
  width: ${({ width }) => width};
  height: ${({ height }) => height};
  background-color: ${({ bgColor }) => bgColor};
  border-radius: 360px;
  align-items: center;
  justify-content: center;
`;

export const TickImg = styled.Image`
  width: 82px;
  height: 72px;
`;

export const MainContainer = styled.View`
  width: 100%;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

export const InpContainer = styled.View<{
  border: string | false | undefined;
  focus: boolean;
}>`
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  margin-top: ${height < 749 ? "5px" : Platform.OS === "ios" ? "18px" : "16px"};
  margin-bottom: ${height < 749
    ? "5px"
    : Platform.OS === "ios"
      ? "14px"
      : "12px"};
  
  padding-left: 20px;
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
  color:${colors.grayScale.gray900};
`;

export const FooterContainer = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: flex-end;
  margin-top: ${height < 749 ? "10px" : "30px"};
`;

export const ButtonView = styled.View`
  flex: 1;
  //width: 100%;
  margin-top: auto;
  height: 60px;
  justify-content: center;
  align-items: center;
  border-radius: 100px;
`;

export const PageText = styled.Text<{
  size: string;
  color: string;
  weight: string | number;
  height: string;
}>`
  font-size: ${({ size }) => size};
  margin-top: 14px;
  color: ${({ color }) => color || "#FFFFFF"};
  font-weight: ${({ weight }) => weight};
  line-height: ${({ height }) => height};
  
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
