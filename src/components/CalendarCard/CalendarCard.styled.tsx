import styled from "styled-components/native";
import { Dimensions, Platform } from "react-native";
import { colors } from "../../utils/colors";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";


const { width, height } = Dimensions.get("screen");

export const Container = styled.View`
    flex-direction: row;
    padding: 18px 12px;
`;

export const TimeBox = styled.View`
    width: 60px;
    border-right-width: 2px;
    border-right-color: ${colors.grayScale.gray300};
`;

export const Time = styled.Text`
    font-family: Roboto-Medium;
    font-size: 14px;
    letter-spacing: 0.2px;
    margin-bottom: 10px;
    color: ${colors.grayScale.gray900};
`;
export const TimeEnd = styled(Time)`
    color: ${colors.grayScale.gray500};
`;

export const CardMeet = styled.View`
    flex-direction: row;
    padding: 18px 14px;
    margin-left: 20px;
    border-color: transparent;
    border-radius: 12px;
    background-color: ${colors.grayScale.gray50};
`;

export const TextBox = styled.View`
    margin-right: ${height < 749 ? "40px" : "76px"};
`;
export const CardTitle = styled.Text`
    font-family: Roboto-Bold;
    font-size: ${height < 749 ? "14px" : "16px"};
    margin-bottom: 10px;
    color: ${colors.grayScale.gray900};
`;
export const UserInfoBox = styled.View`
    flex-direction: row;
    align-items: center;
`;
export const Img = styled.Image`
    width: 23px;
    height: 23px;
    border-radius: 14px;
    margin-right: 20px;
`;
export const UserName = styled.Text`
    font-family: Roboto-Medium;
    font-size: 13px;
    color: ${colors.grayScale.gray900};
`