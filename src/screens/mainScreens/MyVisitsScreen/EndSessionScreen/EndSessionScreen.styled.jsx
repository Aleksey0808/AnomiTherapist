import styled from "styled-components/native";
import {Dimensions, Platform} from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from "react-native-responsive-screen";
import {colors} from "../../../../utils/colors";

const { height, width } = Dimensions.get("screen");


export const ImgContainer = styled.View`
  
  padding: 0;
`;

export const ClockImg = styled.Image`
  width: ${wp("52%")}px;
  height: ${hp("25%")}px;
`

export const Title = styled.Text`
font-family: Roboto-Bold;
font-size: ${height < 749 ? "16px" : "20px"};
font-weight: 700;
color: ${colors.grayScale.gray900};
`;

export const Text = styled.Text`
font-size: ${height < 749 ? "14px" : "16px"};
font-weight: 400;
line-height: 22.4px; 
letter-spacing: 0.2px;
`;

export const UserName = styled.Text`
font-family: Roboto-Bold;
font-size: ${height < 749 ? "20px" : "24px"};
font-weight: 700;
line-height: 28px;
margin-top: ${height < 749 ? "10px" : "20px"};
color: ${colors.grayScale.gray900};
`;

export const PageText = styled.Text`
  font-size: ${({ size }) => size};
  color: ${({ color }) => color || '#FFFFFF'};
  font-weight: ${({ weight }) => weight};
  line-height: ${({ height }) => height};
`;

export const TextContainer = styled.View`
  align-items: center;
  margin: ${height < 740 ? "5px 0 5px" : "10px 0 10px"};
`;

export const MainContainer = styled.View`
  margin-top: ${height < 740 ? "5px" : "20px"};
  padding: 16px;
  align-items: center;
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-color: #EEEEEE;
`;

export const AvatarDefault = styled.Image`
  border-radius: 100px;
  height: ${height < 740 ? "130px" : "200px"};
  width: ${width < 390 ? "130px" : "200px"};

`;

export const BtnContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  margin-top: auto;
`;
