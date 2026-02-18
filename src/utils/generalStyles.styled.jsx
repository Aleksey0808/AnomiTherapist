import styled from "styled-components/native";
import { Dimensions, Platform } from "react-native";
import { colors } from "./colors";
const { height } = Dimensions.get("screen");

export const SafeContainer = styled.SafeAreaView`
  flex: 1;
  background-color: ${colors.others.white};
  padding: ${height < 749
    ? "5px 12px"
    : Platform.OS === "ios"
    ? "16px 14px"
    : "14px 12px"};
`;

export const Container = styled.View`
  align-items: center;
  padding: ${height < 749
    ? '0 10px'
    : Platform.OS === 'ios'
      ? '0 18px'
      : '5px 10px'};
`;

export const AnotherContainer = styled.View`
  padding: ${height < 749
    ? '0 10px'
    : Platform.OS === 'ios'
      ? '0 18px'
      : '5px 10px'};
`;
