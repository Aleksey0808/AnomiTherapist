import styled from "styled-components/native";
import { colors } from "../../utils/colors";

export const PrimaryButton = styled.TouchableOpacity`
  width: 100%;
  padding: 18px 16px;
  justify-content: center;
  align-items: center;
  margin-top: auto;
  border-radius: 100px;
  border-width: 1px;
  border-color: ${({ border }) => (border ? border : "transparent")};
  background-color: ${({ bg, disabled }) => {
    if (disabled) {
      return colors.grayScale.gray300;
    } else {
      return bg || colors.buttons.btnBlue;
    }
  }};
`;

export const PrimaryButtonText = styled.Text`
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.2px;
  color: ${({ color }) => (color ? color : colors.others.white)};
`;
//  text-shadow: 4px 8px 24px rgba(36, 107, 253, 0.25);
