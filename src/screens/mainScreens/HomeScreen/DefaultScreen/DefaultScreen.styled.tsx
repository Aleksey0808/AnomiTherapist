import styled from "styled-components/native";
import { Dimensions, Platform } from "react-native";
import { colors } from "../../../../utils/colors";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";

const { height } = Dimensions.get("screen");

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 62px;
  width: 100%;
  padding: 0 10px 0 10px
`;

export const HeaderBox = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const ProfileInfoView = styled.View`
  width: 100%;
  padding: ${height < 650 ? "24px 4px 20px 14px" : "24px 10px 24px 20px"};
  margin-top: ${height < 650 ? "6px" : "14px"};
  border-radius: 32px;
  background-color: ${colors.main.primary500};
`;

export const ProfileInfoViewTitle = styled.Text`
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: ${height < 650 ? "18px" : "22px"};
  letter-spacing: 0.2px;
  color: ${colors.others.white};
`;

export const ProfileInfoViewText = styled.Text`
  margin-top: 12px;
  font-family: Roboto-Regular;
  font-size: 12px;
  letter-spacing: 0.2px;
  color: ${colors.others.white};
`;

export const ProfileInfoViewBtn = styled.TouchableOpacity`
  align-self: flex-start;
  margin-top: 12px;
  padding: 8px 26px;
  justify-content: center;
  align-items: center;
  border-radius: 100px;
  color: ${colors.buttons.btnBlue};
  background-color: ${colors.others.white};
`;

export const ProfileInfoViewBtnText = styled.Text`
  font-family: Roboto-Regular;
  font-size: 14px;
  letter-spacing: 0.2px;
  color: ${colors.buttons.btnBlue};
`;

export const CalendarBox = styled.View`
  /* flex: 1; */
  border-radius: 32px;
  /* background-color: "rgba(238, 244, 255, 1)";  */
  /* height: 70px; */
  padding-bottom: 20px;
`;

export const CaledarSetting = styled.TouchableOpacity`
  flex-direction: row;
  align-self: flex-start;
  align-items: center;
`;
export const CalendarSettingsText = styled.Text`
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: 20px;
  margin-left: 10px;
  margin-right: 20px;
  color: ${colors.grayScale.gray900};
`;

export const ScheduleText = styled.Text`
  font-family: Roboto-Regular;
  font-size: 16px;
  align-self: center;
  margin-top: 60px;
  color: ${colors.grayScale.gray600};
`;

export const ArrowView = styled.View`
  margin-top: 5px;
`;

export const List = styled.FlatList`
  /* margin-top: ${({ data }) => (data.length > 1 ? "15px" : "5px")}; */
`;

//other styles//

export const Notify = styled.View`
  flex-direction: row;
`;

export const NotifyQuantity = styled.Text`
  /* margin-top: ${height < 872 ? "8px" : "12px"}; */
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: ${hp("1%")}px;
  letter-spacing: 0.2px;
  text-align: center;
  color: ${colors.buttons.btnBlue};
`;
