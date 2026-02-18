import styled from "styled-components/native";
import { colors } from "../../utils/colors";
import { Platform, Dimensions } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const { height } = Dimensions.get("screen");

export const Container = styled.View`
  position: relative;
  padding: ${height < 749 ? "8px" : Platform.OS === "ios" ? "10px" : "12px"};
  background-color: #fff;
  border-radius: 16px;
`;

export const Wrapper = styled.View`
  margin-bottom: ${height < 650
    ? "8px"
    : Platform.OS === "ios"
      ? "10px"
      : "12px"};
`;

export const Info = styled.View`
  flex-direction: row;
`;

export const Title = styled.Text`
  font-family: Roboto-Bold;
  font-size: ${hp("2%")}px;
  font-weight: 700;
  color: ${colors.grayScale.gray900};
  font-style: normal;
  margin-bottom: ${height < 650
    ? "4px"
    : Platform.OS === "ios"
      ? "6px"
      : "6px"};
`;

export const Time = styled.Text`
  font-family: Roboto-Medium;
  font-size: ${hp("1.8%")}px;
  font-weight: 500;
  color: ${colors.grayScale.gray700};
  font-style: normal;
  margin-bottom: ${height < 650
    ? "4px"
    : Platform.OS === "ios"
      ? "6px"
      : "6px"};
`;

export const WrapperTitle = styled.View`
  flex: 1;
`;

export const New = styled.View`
  position: absolute;
  top: 10px;
  right: 10px;
  width: 12px;
  height: 12px;
  background-color: #429df0;
  border-radius: 100px;
`;

export const Message = styled.View`
  /* flex-wrap: nowrap; */
  font-family: Roboto-Medium;
  font-size: ${hp("2%")}px;
  font-style: normal;
  font-weight: 500;
  color: ${colors.grayScale.gray800};
`;

export const Icon = styled.View`
  padding: 16px;
  justify-content: center;
  align-items: center;
  border-radius: 100px;
  background-color: rgba(247, 85, 85, 0.08);
  margin-right: 10px;
  width: 52px;
  height: 52px;
  ${(props) => {
    switch (props.bg) {
      case "CONSULTAION_CANCELLED_USER":
      case "CONSULTAION_CANCELLED_EXPERT":
      case "CONSULTAION_FAILED_EXPERT":
        return `background-color: $rgba(169, 30, 30, 0.08);`;
      case "RESCHEDULE":
        return `background-color: rgba(28, 189, 71, 0.08);`;
      case "CONSULTATION_CREATED":
        return `background-color: rgba(28, 189, 71, 0.08);`;
      case "SYSTEM":
        return `background-color: rgba(218, 168, 29, 0.08);`;
      case "PAYMENT_ADDED":
        return `background-color: rgba(40, 28, 203, 0.08);`;
      case "ACCOUNT_CREATED":
        return `background-color: rgba(28, 189, 71, 0.08);`;
        case "CONSULTAION_APPROVED":
		    case "CONSULTAION_FINISH":
        return `background-color: rgba(28, 189, 95, 0.08);`;

      default:
        break;
    }
  }}
`;
