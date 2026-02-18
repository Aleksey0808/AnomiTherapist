import styled from "styled-components/native";
import {colors} from "../../../../utils/colors";

export const Container = styled.SafeAreaView`
    flex: 1;
    padding-bottom: 10px;
    background-color: ${colors.others.white};
`;

export const SelectDays = styled.Text`
    font-size: 18px;
    font-weight: 700;
`;

export const DaysContainer = styled.View`
    padding-top: 32px;
    flex-direction: row;
    flex-wrap: wrap;
`;

export const DayCheckContainer = styled.View`
    width: 33%;
    margin-bottom: 18px;
`;


