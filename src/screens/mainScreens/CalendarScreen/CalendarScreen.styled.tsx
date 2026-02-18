import styled from "styled-components/native";
import { Dimensions, Platform } from "react-native";
import { colors } from "../../../utils/colors";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";


const { height } = Dimensions.get("screen");

export const Header = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-top: 40px;

`;
export const DateView = styled.View`
    flex-direction: row;
`;
export const Date = styled.Text`
    font-size: 32px;
    margin-right: 10px;
    color: ${colors.others.black}
`;

export const DayView = styled.View`
    flex-direction: column;
`
export const Day = styled.Text`
    font-size: 18px;
    color: ${colors.grayScale.gray500};
`;
export const TodayView = styled.View`
    justify-content: center;
    height: 34px;
    padding: 0 32px;
    //border: 1px solid black;
    border-radius: 12px;
    background-color: ${colors.transparent.trGreen};
`;
export const Today = styled.Text`
    
    font-size: 14px;
    color: ${colors.alerts_status.success};
`