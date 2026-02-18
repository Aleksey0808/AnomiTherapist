import styled from "styled-components/native";
import {Dimensions, Platform} from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from "react-native-responsive-screen";
import {colors} from "../../../../utils/colors";

const { height, width } = Dimensions.get("screen");

export const Avatar = styled.Image`
  border-radius: 100px;
  height: ${height < 740 ? "130px" : "200px"};
  width: ${width < 390 ? "130px" : "200px"};
  margin-top: 20px;
`;

export const AvatarDefaultBox = styled.View`
    margin-top: 30px;
`;

export const Title = styled.Text`
font-family: Roboto-Bold;
font-size: ${height < 749 ? "16px" : "20px"};
font-weight: 700;
margin-top: 10px;
color: ${colors.grayScale.gray900};
`;

export const StarsContainer = styled.View`
  flex-direction: row;
  margin: ${height < 749 ? "0 0" : "6px 0"};
`;

export const Star = styled.Image`
  margin: 8px;
`;

export const Line = styled.View`
    height: 2px;
    width: 100%;
    border: 1px solid ${colors.grayScale.gray200};
    
`;

export const BtnContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
`;