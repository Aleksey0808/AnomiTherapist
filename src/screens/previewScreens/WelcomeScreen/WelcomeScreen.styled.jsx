import styled from "styled-components/native";
import { Platform, Dimensions } from "react-native";
import { colors } from "../../../utils/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const { height } = Dimensions.get("screen");

export const Container = styled.View`
  flex: 1;
  justify-content: flex-start;
  padding-top: ${height < 650 ? "0" : "10px"};
  padding-bottom: 10px;
  background-color: ${colors.others.white};
`;

export const Img = styled.Image`
  align-self: center;
  width: ${wp("100%")}px;
  height: ${hp("55%")}px;
`;

export const MainTitle = styled.Text`
  font-family: Roboto-Bold;
  font-size: ${hp("6,5%")}px;
  font-weight: 700;
  margin-top: 15px;
  padding-left: 24px;
  padding-right: 24px;
  text-align: center;
  color: ${colors.buttons.btnBlue};
`;

export const SmallText = styled.Text`
  font-family: Roboto-Medium;
  font-size: 16px;
  margin-top: ${height < 872 ? "5px" : "10px"};
  align-self: center;
`;

export const Btn = styled.TouchableOpacity`
  justify-content: center;
  align-items: center;
  margin-top: auto;
  padding: ${height < 872 ? "16px" : Platform.OS === "ios" ? "20px" : "18px"};
  border-radius: 100px;
  background-color: ${colors.buttons.btnBlue};
  margin-bottom: 30px;
`;

export const BtnText = styled.Text`
  font-family: Roboto-Medium;
  font-size: 16px;
  font-weight: 700;
  color: ${colors.others.white};
`;
