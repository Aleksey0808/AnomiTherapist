import styled from "styled-components/native";
import { colors } from "../../utils/colors";

export const HeaderContainer = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 10px 24px;
  background-color: ${colors.others.white};
`;

export const Icon = styled.Image`
  width: 24px;
  height: 24px;
  margin-right: 16px;
`;

export const Title = styled.Text`
  font-family: Roboto-Bold;
  font-size: 24px;
  font-weight: 700;
  color: ${colors.others.black};
`;
