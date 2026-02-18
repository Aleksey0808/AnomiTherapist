import styled from "styled-components/native";
import { colors } from "../../utils/colors";
import { Platform, Dimensions } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

const { height, width } = Dimensions.get("screen");

export const Container = styled.TouchableOpacity`
  flex-direction: row;
  align-items: flex-start;
  margin-top: 10px;
  padding: ${height < 749 ? "8px" : Platform.OS === "ios" ? "16px" : "12px"};
  background-color: #fff;
  border-radius: 24px;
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
  /* max-width: 210px; */
`;

// export const NameContainer = styled.View`
//   flex-direction: row;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 8px;
// `;

export const Name = styled.Text`
  font-family: Roboto-Bold;
  font-size: ${hp("2.5%")}px;
  font-weight: 700;
  color: ${colors.grayScale.gray900};

  margin-right: 10px;
`;

export const Status = styled.Text`
  font-family: Roboto-Medium;
  font-size: ${hp("2%")}px;
  font-style: normal;
  font-weight: 500;
  max-width: 170px;
  color: ${colors.grayScale.gray500};

  margin-bottom: ${height < 749 ? "8px" : Platform.OS === "ios" ? "14px" : "10px"};
`;

export const Price = styled.Text`
  margin-bottom: ${height < 749 ? "8px" : Platform.OS === "ios" ? "10px" : "6px"};
`;
export const PriceNumber = styled.Text`
  font-family: Roboto-Medium;
  font-size: ${hp("2.5%")}px;
  font-weight: 600;
  color: ${colors.buttons.btnBlue};
`;

export const PriceTime = styled.Text`
  font-family: Roboto-Regular;
  font-size: ${hp("2.5%")}px;
  font-weight: 400;
  color: ${colors.grayScale.gray400};
`;

export const GradeContainer = styled.View`
  flex-direction: row;
  align-items: center;
  font-family: Roboto-Medium;
  font-size: ${hp("2%")}px;
  font-style: normal;
  font-weight: 500;
  color: ${colors.grayScale.gray800};
`;

export const Grade = styled.Text`
  margin-left: 8px;
  margin-right: 8px;
`;

export const Reviews = styled.Text`
  color: ${colors.grayScale.gray500};
`;
