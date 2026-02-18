import styled from "styled-components/native";
import { colors } from "../../utils/colors";

export const ReasonContainer = styled.View`
    flex-direction: row;
    align-items: center;
    margin-top: 24px;
`;

export const RadioBtn = styled.TouchableOpacity`
    height: 20px;
    width: 20px;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    border: 1px solid ${colors.grayScale.gray300};
    background-color: ${colors.grayScale.gray50};
`;
export const RadioBtnIcon = styled.View`
    height: 14px;
    width: 14px;
    border-radius: 7px;
    background-color: ${colors.buttons.btnBlue};
`;