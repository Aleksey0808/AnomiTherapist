import styled from "styled-components/native";
import { colors } from "../../utils/colors";

export const ModalView = styled.View`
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
  margin-bottom: 24px;
  font-family: Roboto-Regular;
  font-size: 16px;
  letter-spacing: 0.2px;
  text-align: center;
  color: ${colors.grayScale.gray900};
`;

export const ButtonView = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  width: 50%;
  gap: 10px;
`;

export const ModalBox = styled.View`
  position: absolute;
  top: 260px;
  right: 0;
  padding: 10px 20px;
  border-width: 1px;
  border-radius: 24px;
  border-color: ${colors.buttons.btnBlue};
  background-color: ${colors.others.white};
`;

export const CalendarButtonView = styled.TouchableOpacity`
  flex-direction: row;
  padding: 10px 14px;
`;
export const CalendarModalText = styled.Text`
  font-family: Roboto-Regular;
  font-size: 14px;
  margin-left: 10px;
  color: ${colors.grayScale.gray900};
`;