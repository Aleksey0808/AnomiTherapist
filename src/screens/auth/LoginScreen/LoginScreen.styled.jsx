import { Platform, Dimensions } from "react-native";
import styled from "styled-components/native";
import { colors } from "../../../utils/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const { height } = Dimensions.get("screen");

export const Container = styled.View`
  flex: 1;
  align-items: center;
  justify-content: flex-start;
  padding: ${Platform.OS === "ios" ? "0px 12px" : "0px 10px"};
  background-color: ${colors.others.white};
`;

export const InputBox = styled.View`
  padding: 5px 5px;
  justify-content: space-between;
  flex: 1;
`;
export const Header = styled.View`
  width: 100%;
  align-items: flex-start;
  padding: ${height < 749
    ? "5px"
    : Platform.OS === "ios"
    ? "0px 20px"
    : "0px 10px"};
`;

export const Logo = styled.Image`
  width: ${height < 749 ? "120px" : "140px"};
  height: ${height < 749 ? "120px" : "140px"};
  margin-bottom: ${height < 749
    ? "5px"
    : Platform.OS === "ios"
    ? "20px"
    : "10px"};
`;

export const Title = styled.Text`
  margin-bottom: ${height < 749
    ? "10px"
    : Platform.OS === "ios"
    ? "20px"
    : "8px"};
  font-family: Roboto-Bold;
  font-size: ${hp("4%")}px;
  font-weight: 700;
  text-align: center;
`;

export const Form = styled.View`
  justify-content: center;
  align-items: center;
`;

export const InpContainer = styled.View`
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  margin-top: ${height < 749 ? "5px" : Platform.OS === "ios" ? "12px" : "10px"};
  padding: 0px 20px 0px 20px;
  width: 100%;
  margin-bottom: ${height < 749
    ? "5px"
    : Platform.OS === "ios"
    ? "12px"
    : "10px"};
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

export const Input = styled.TextInput`
  font-family: Roboto-Regular;
  font-size: ${hp("2%")}px;
  width: 100%;
  margin-left: ${wp("7")}px;
  color:${colors.grayScale.gray900};
`;

export const ErrorContainer = styled.View`
  margin-left: ${wp("8")}px;
  margin-right: ${wp("6")}px;
  justify-content: flex-start;
  align-items: flex-start;
`;

export const Error = styled.Text`
  justify-content: flex-start;
  align-items: flex-start;
  font-family: Roboto-Regular;
  font-size: ${hp("1.4%")}px;
  color: ${colors.alerts_status.error};
`;

export const CheckboxContainer = styled.View`
  margin-top: ${height < 749
    ? "10px"
    : Platform.OS === "ios"
    ? "25px"
    : "16px"};
  margin-bottom: ${height < 749
    ? "8px"
    : Platform.OS === "ios"
    ? "25px"
    : "16px"};
`;

export const Footer = styled.View``;
// margin-top: ${height < 749 ? '150px' : Platform.OS === 'ios' ? '230px' : '200px'};

export const ButtonView = styled.View`
  margin-bottom: ${height < 749
    ? "6px"
    : Platform.OS === "ios"
    ? "18px"
    : "10px"};
  height: 60px;
  justify-content: center;
  align-items: center;
  border-radius: 100px;
`;

export const Forgot = styled.Text`
  align-self: center;
  font-family: Roboto-Medium;
  font-weight: 500;
  font-size: ${hp("2%")}px;
  color: ${colors.buttons.btnBlue};
`;
