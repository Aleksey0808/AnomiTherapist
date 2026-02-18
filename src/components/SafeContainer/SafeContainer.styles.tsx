import styled from "styled-components/native";
import { Dimensions, Platform } from "react-native";
import { colors } from "../../utils/colors";

const { height } = Dimensions.get("screen");

export const SafeAreaContainer = styled.SafeAreaView`
  flex: 1;
  background-color: ${colors.others.white};
`;
export const InnerContainer = styled.View`
  flex: 1;
  padding: ${height < 749
    ? "5px 16px"
    : Platform.OS === "ios"
    ? "10px 20px"
    : "10px 16px"};
`;
