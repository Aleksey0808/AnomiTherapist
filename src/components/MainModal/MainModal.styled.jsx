import styled from "styled-components/native";
import { colors } from "../../utils/colors";

export const BackDrop = styled.TouchableOpacity`
  height: 100%;
  justify-content: ${({ position }) => (position ? "flex-end" : "center")};
  align-items: ${({ position }) => (position ? "stretch" : "center")};
  background-color: ${colors.transparent.trModal};
`;

export const ModalContainer = styled.View`
  border-radius: ${({ position }) => (position ? 0 : "48px")};
  border-top-right-radius: 48px;
  border-top-left-radius: 48px;
  background-color: ${colors.others.white};
`;
