import styled from "styled-components/native";
import {colors} from "../../../../utils/colors";
import { Platform, Dimensions } from "react-native";
const { height } = Dimensions.get("screen"); 

export const Container = styled.SafeAreaView`
    flex: 1;
    padding-bottom: 10px;
    background-color: ${colors.others.white};
`;

export const SelectDays = styled.Text`
    font-size: ${height < 749 ? "16px" : "18px"};
    font-weight: 700;
`;

export const DaysContainer = styled.View`
    padding-top: 32px;
    flex-direction: row;
    flex-wrap: wrap;
`;

export const DayCheckContainer = styled.View`
    width: 33%;
    margin-bottom: ${height < 749 ? "16px" : "18px"};
`;

export const HourContainer = styled.TouchableOpacity`
    width: 30%;
    margin-bottom: ${height < 749 ? "12px" : "18px"};
    align-items: center;
    justify-content: center;
    height: 45px;
    padding: ${height < 749 ? "8px 20px 8px 20px" : "10px 24px 10px 24px"};
    border-color: ${colors.main.primary500};
    border-radius: 100px;
    border-width: 2px;
    background-color: ${(p) => !p.checked ? colors.others.white : colors.main.primary500};
`;

export const WorkingHoursContainer = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
      padding: 0px 24px 0px 24px;
`;

export const HourText = styled.Text`
    font-size: 18px;
    font-weight: 700;
    color: ${(p) => p.checked ? colors.others.white : colors.main.primary500};
`;


export const DayContainer = styled.Pressable`
    width: 60px;
    height: 80px;
    border-width: 2px;
    border-radius: 12px;
    display: ${({isActive}) => (isActive 
        ? "inline" 
        : "none")};
    border-color: ${({isActive}) => (isActive 
        ? colors.buttons.btnBlue 
        : colors.grayScale.gray500)};
    background-color: ${({isSelected, isActive}) => (isSelected 
        ? colors.buttons.btnBlue 
        : (isActive ? colors.transparent.trBlue : colors.grayScale.gray100))};
    align-items: center;
    justify-content: center;
    margin-right: 8px;
`;

export const DayContainerText = styled.Text`
    font-size: 18px;
    font-weight: bold;
    color: ${({isSelected, isActive}) => (isSelected 
        ? colors.others.white 
        : (isActive ? colors.buttons.btnBlue : colors.grayScale.gray500))};


`;

export const IconBox = styled.View`
position: absolute;
right: 3px;
top: 3px;
`;
