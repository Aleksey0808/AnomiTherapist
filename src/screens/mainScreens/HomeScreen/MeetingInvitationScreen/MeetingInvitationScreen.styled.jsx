import styled from "styled-components/native";
import { colors } from "../../../../utils/colors";
import { Platform, Dimensions } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import ReadMore from "@fawazahmed/react-native-read-more";

const { height, width } = Dimensions.get("screen");

export const Container = styled.View`
  flex: 1;
  background-color: ${colors.others.white};
`;

export const User = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: ${height < 749 ? "10px" : Platform.OS === "ios" ? "25px" : "20px"};
  margin-bottom: ${height < 749 ? "10px" : Platform.OS === "ios" ? "25px" : "20px"};

  padding: ${height < 749 ? "12px" : Platform.OS === "ios" ? "18px" : "14px"};
  background-color: #FFF;
  border-radius: 24px;

`;

export const UserContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 15px;
`;

export const AvatarDefault = styled.Image`
  align-items: center;
  justify-content: center;
  height: 110px;
  width: 110px;
  border-radius: 16px;
  background-color: ${colors.transparent.trBlue};
`;

export const Name = styled.Text`
  font-family: Roboto-Bold;
  font-size: ${hp("2.8%")}px;
  font-weight: 700;
  color: ${colors.grayScale.gray900};

  margin-right: 10px;
`;

export const Status = styled.Text`
  font-family: Roboto-Medium;
  font-size: ${hp("2%")}px;
  font-style: normal;
  font-weight: 500;
  color: ${colors.grayScale.gray500};

  margin-bottom: ${height < 749 ? "20px" : Platform.OS === "ios" ? "24px" : "12px"};
`;

export const Wrapper = styled.View`
  flex: 1;
`;

export const Wrap = styled.View`
  flex-direction: row;
`;

export const Title = styled.Text`
  font-family: Roboto-Medium;
  font-size: ${hp("2.6%")}px;
  font-weight: 700;
  margin-bottom: ${height < 749 ? "6px" : Platform.OS === "ios" ? "16px" : "12px"};
  color: ${colors.grayScale.gray900};
`;

export const ScrollWrapper = styled.View`
  /* max-height: ${height < 749 ? "55px" : Platform.OS === "ios" ? "100px" : "65px"}; */
  /* flex-direction: row; */
  /* gap: ${height < 749 ? "4px" : Platform.OS === "ios" ? "6px" : "8px"}; */
`;  

export const Scroll = styled.View`
  flex: 1;
  max-width: 300px;
`;

export const Problem = styled(ReadMore)`
  font-family: Roboto-Regular;
  font-size: ${hp("1.9%")}px;
  font-weight: 400;
  color: ${colors.grayScale.gray900};
`;

export const Info = styled.Text`
  font-family: Roboto-Regular;
  font-size: ${hp("2.2%")}px;
  font-weight: 500;
  color: ${colors.grayScale.gray800};
  margin-bottom: ${height < 749 ? "4px" : Platform.OS === "ios" ? "14px" : "16px"};
  color: ${colors.grayScale.gray900};
`;

export const CardWrapper = styled.View`
/* display: none; */
  margin-top: ${height < 749 ? "8px" : Platform.OS === "ios" ? "16px" : "10px"};
  margin-bottom: ${height < 749 ? "8px" : Platform.OS === "ios" ? "20px" : "10px"};
`;

export const Card = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: ${height < 749 ? "10px" : Platform.OS === "ios" ? "16px" : "14px"};
  background-color: #FFF;
  border-radius: 24px;
`;

export const Icon = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: ${height < 749 ? "50px" : "60px"};
  width: ${height < 749 ? "50px" : "60px"};
  border-radius: 100px;
  margin-right: 16px;
  background-color: ${colors.transparent.trBlue};
`;

export const Time = styled.Text`
  font-family: Roboto-Regular;
  font-size: ${hp("2%")}px;
  font-weight: 500;
  color: ${colors.buttons.btnBlue};
`;

export const TimeText = styled.Text`
  font-family: Roboto-Regular;
  font-size: ${hp("1.2%")}px;
  font-weight: 500;
  color: ${colors.buttons.btnBlue};
`;

export const InfoCard = styled.Text`
  font-family: Roboto-Regular;
  font-size: ${hp("1.5%")}px;
  font-weight: 500;
  color: ${colors.grayScale.gray800};
`;

export const BtnContainer = styled.View`
  margin-top: auto;
`;

export const BtnWrapper = styled.View` 
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${height < 749 ? "10px" : Platform.OS === "ios" ? "22px" : "18px"};
  margin-top: ${height < 749 ? "8px" : Platform.OS === "ios" ? "6px" : "5px"};
`;

export const Btn = styled.TouchableOpacity`
  z-index: 1000;
  padding-top: ${height < 749 ? "8px" : Platform.OS === "ios" ? "10px" : "10px"};
`;

export const ButtonText = styled.Text`
  font-family: Roboto-Regular;
  font-weight: 500;
  font-size: ${hp("2%")}px;
  letter-spacing: 0.2px;
  text-shadow: 4px 8px 24px rgba(36, 107, 253, 0.25);
  color: ${colors.grayScale.gray500};
`;

export const ModalView = styled.View`
  border-radius: 48px;
  padding: 0 24px;
  background-color: ${colors.others.white};
`;

export const ModalHeader = styled.View`
  padding: ${height < 749 ? "16px 0" : "24px 0"};
  border-bottom-width: 1px;
  border-color: ${colors.grayScale.gray200};
`;

export const ModalHeaderText = styled.Text`
  font-family: Roboto-Bold;
  font-size: ${hp(2.6)}px;
  font-weight: 700;
  letter-spacing: 0.2px;
  text-align: center;
  color: ${colors.buttons.btnRed};
`;

export const ModalBody = styled.View`
  padding: ${height < 749 ? "16px 0" : "24px 0"};
  border-top-width: 1px;
  border-color: ${colors.grayScale.gray200};
`;

export const ModalBodyText = styled.Text`
  font-family: Roboto-Regular;
  font-size: ${hp(2)}px;
  font-weight: 500;
  letter-spacing: 0.4px;
  text-align: center;
  color: ${colors.grayScale.gray900};
`;

export const ModalFooter = styled.View`
  width: 100%;
  padding: ${height < 749 ? "16px 0" : "24px 0"};
  flex-direction: row;
  justify-content: center;
  gap: 12px;
  border-top-width: 1px;
  border-color: ${colors.grayScale.gray200};
`;

export const ModalFooterBtnCancel = styled.TouchableOpacity`
  width: 50%;
  padding: ${height < 749 ? "12px 18px" : "18px 16px"};
  justify-content: center;
  align-items: center;
  border-radius: 100px;
  background-color: ${colors.main.primary100};
`;

export const ModalFooterBtnSubmit = styled(ModalFooterBtnCancel)`
  background-color: ${colors.buttons.btnBlue};
`;

export const ModalFooterBtnText = styled.Text`
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: ${hp(1.9)}px;
  letter-spacing: 0.2px;
  color: ${colors.buttons.btnBlue};
`;

export const ModalFooterBtnSubmitText = styled(ModalFooterBtnText)`
  color: ${colors.others.white};
  text-shadow: 4px 8px 24px rgba(36, 107, 253, 0.25);
`;

