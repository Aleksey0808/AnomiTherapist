import styled from "styled-components/native";
import { Platform, Dimensions } from "react-native";
import { colors } from "../../../../utils/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
const { height } = Dimensions.get("screen");

export const Container = styled.View`
  flex: 1;
  background-color: ${colors.others.white};
  padding-left: 24px;
  padding-right: 24px;
`;

export const ExpertInfoBox = styled.View`
  flex-direction: row;
  margin: 0;
  padding-top: ${height < 650 ? "10px" : "24px"};
  padding-bottom: ${height < 650 ? "10px" : "24px"};
  border-bottom-width: 1px;
  border-bottom-color: ${colors.grayScale.gray200};
`;

export const Img = styled.Image`
  width: 100%;
  height: 100%;
  border-radius: 100px;
`;
export const PickerView = styled.TouchableOpacity`
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 100px;
  margin-bottom: 10px;
  border-radius: 100px;
  background-color: ${colors.transparent.trBlue};
`;

export const NameLetter = styled.Text`
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: 58px;
  color: ${colors.buttons.btnBlue};
`;
export const BtnPicker = styled.TouchableOpacity`
  position: absolute;
  bottom: 0;
  right: -6;
  z-index: 99;
`;

export const ExpertName = styled.Text`
  font-family: Roboto-Bold;
  font-size: ${hp("3%")}px;
  font-weight: 700;
  margin-top: 30px;
  margin-left: 20px;
  margin-bottom: ${height < 650 ? "5px" : "10px"};
  flex: 1;
  color: ${colors.grayScale.gray900};
`;

export const UserNumber = styled.Text`
  font-family: Roboto-Bold;
  font-size: ${hp("1.5%")}px;
  font-weight: 600;
  color: ${colors.grayScale.gray900};
`;

export const ScreensContainer = styled.View`
  margin: 0;
  padding-top: ${height < 650 ? "10px" : "24px"};
`;

export const OneScreenBox = styled.Pressable`
  flex-direction: row;
  align-items: center;
  padding-bottom: 20px;
  margin-bottom: ${height < 650
    ? "10px"
    : Platform.OS === "ios"
    ? "10px"
    : "20px"};
`;

export const ScreenTitle = styled.Text`
  font-family: Roboto-Medium;
  font-size: 18px;
  font-weight: 600;
  margin-left: 20px;
  color: ${colors.others.black};
`;
export const ScreenArrow = styled.TouchableOpacity`
  margin-left: auto;
`;

export const Logout = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
`;
export const LogoutTitle = styled(ScreenTitle)`
  color: red;
`;

// export const ImgDefault = styled(Ionicons)`
//     text-align: center;
//     vertical-align: middle;
//     justify-content: center;
//     width: ${height < 650 ? "120px" : "140px"};
//     height: ${height < 650 ? "120px" : "140px"};
//     border-radius: 100px;
//     color: ${colors.others.white};
//     background-color: ${colors.grayScale.gray500};
// `
export const ImageBackGround = styled.Image`
  position: absolute;
  width: 300px;
  height: 300px;
  z-index: 1;
  bottom: 20px;
  right: -70px;
  opacity: 0.15;
`;

export const ModalFooterBox = styled.View`
  width: 100%;
  padding: ${height < 749 ? "16px 0" : "24px 0"};
  flex-direction: row;
  justify-content: center;
  gap: 12px;
`;
