import styled from "styled-components/native";
import { colors } from "../../../../utils/colors";


export const Container = styled.View`
  flex: 1;
  background-color: ${colors.others.white};
`;

export const Title = styled.Text`
    font-family: Roboto-Bold;
    font-size: 20px;
    font-weight: 700;
    margin-top: 10px;
    color: ${colors.grayScale.gray900};
`;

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

export const TextOfReason = styled.Text`
    font-family: Roboto-Bold;
    font-size: 16px;
    font-weight: 500;
    letter-spacing: 0.2px;
    margin-left: 10px;
    color: ${colors.grayScale.gray900};
`;

export const Input = styled.TextInput`
    padding: 10px;
    margin-top: 10px;
    border-radius: 16px;
    background-color: ${colors.grayScale.gray50};
    color:${colors.grayScale.gray900};
`

export const Btn = styled.TouchableOpacity`
    justify-content: center;
    align-items: center;
    padding: 18px 16px;
    margin-top: 10px;
    border-radius: 100px;

    background-color: ${({disabled}) => (disabled ? colors.grayScale.gray400 : colors.buttons.btnBlue)};
`;

export const TextBtn = styled.Text`
    font-family: Roboto-Regular;
    font-size: 16px;
    font-weight: 700;
    color: ${colors.others.white}
`;

export const VerifyModal = styled.View`
  padding: 40px 32px 32px 32px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 48px;
  background-color: ${colors.others.white};
`;

export const ModalTitle = styled.Text`
  margin-top: 32px;
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: 24px;
  text-align: center;
  color: ${colors.buttons.btnBlue};
`;

export const ModalDescription = styled.Text`
  margin-top: 16px;
  font-family: Roboto-Regular;
  font-size: 16px;
  letter-spacing: 0.2px;
  text-align: center;
  color: ${colors.grayScale.gray900};
`;