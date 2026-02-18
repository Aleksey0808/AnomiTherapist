import styled from "styled-components/native";
import { Dimensions } from "react-native";

import { colors } from "../../utils/colors";

const { height } = Dimensions.get("screen");

export const BtnHome = styled.TouchableOpacity`
  border-radius: 100px;
  padding: ${({padding}) => {
    if (padding) {
      return height < 749 ? "10px 24px" : "18px 42px";
    }
    return height < 749 ? "10px 16px" : "18px 24px";
  }}; 
  margin: 4px;
  background-color: ${colors.main.primary100};
`;

export const BtnHomeText = styled.Text`
  font-size: ${height < 749 ? "14px" : "16px"};
  font-weight: 700;
  line-height: 22px;
  letter-spacing: 0.2px;
  color: ${colors.main.primary500};
`;

export const BtnReview = styled.TouchableOpacity`
  border-radius: 100px;
  padding: ${({padding}) => {
    if (padding) {
      return height < 749 ? "10px 24px" : "18px 42px";
    }
    return height < 749 ? "10px 16px" : "18px 24px";
  }};
  margin: 4px;
  background-color: ${colors.buttons.btnBlue};
`;

export const BtnReviewText = styled.Text`
  font-size: ${height < 749 ? "14px" : "16px"};
  font-weight: 700;
  line-height: 22px;
  letter-spacing: 0.2px;
  color: ${colors.others.white};
`;

export const ComplainBtn = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-top: 20px;
  padding: ${height < 749 ? "10px 16px" : "18px 24px"};
  border-radius: 100px;
  background-color: ${colors.buttons.btnRed};
`;

export const ComplainBtnText = styled.Text`
  font-size: ${height < 749 ? "14px" : "16px"};
  font-weight: 700;
  line-height: 22px;
  letter-spacing: 0.2px;
  margin-left: 10px;
  color: ${colors.others.white};
`;