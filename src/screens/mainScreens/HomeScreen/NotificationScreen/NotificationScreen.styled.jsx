import styled from "styled-components/native";
import { colors } from "../../../../utils/colors";
import { Platform, Dimensions } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";

const { height } = Dimensions.get("screen");

export const Container = styled.View`
   flex: 1;
  background-color: ${colors.others.white};
  padding-bottom: 55px;
`;

export const Wrapper = styled.View`
   /* flex-direction: column; */
  /* align-items: flex-end; */
  /* justify-content: flex-end; */
`;

export const Header = styled.View`
  width: 100%;
  align-items: flex-start;
  padding-left: ${height < 749 ? "5px" : Platform.OS === 'ios' ? '22px' : '10px'};
  padding-bottom: ${height < 749 ? "5px" : Platform.OS === 'ios' ? '22px' : '10px'};
`;

export const NotFoundView = styled.View`
  padding: 100px 0;
`;

export const NotFoundTitle = styled.Text`
  margin-bottom: ${hp(1.4)}px;
  font-size: ${hp(2.8)}px;
  text-align: center;
`;

export const NotFoundText = styled.Text`
  font-family: Roboto-Regular;
  font-size: ${hp(2.15)}px;
  letter-spacing: 0.2px;
  text-align: center;
  color: ${colors.grayScale.gray900};
`;
