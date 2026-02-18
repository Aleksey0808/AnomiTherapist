import styled from "styled-components/native";
import { Dimensions } from "react-native";
import { colors } from "../../utils/colors";

const { height } = Dimensions.get("screen");

export const CategoryList = styled.FlatList`
  padding: 10px 0px;
  margin-bottom: 10px;
  flex-grow: 0;
`;

export const CategoryButton = styled.TouchableOpacity`
  /* width: calc(100% / 3); */
  padding: ${height < 749 ? "0 15px 10px 16px" : "0 20px 10px 16px"};
  justify-content: center;
  align-items: center;
  border-bottom-width: 2px;
  border-color: ${({ active }) =>
    active ? colors.buttons.btnBlue : colors.grayScale.gray200};
`;
export const CategoryButtonText = styled.Text`
  font-family: Roboto-Medium;
  font-size: ${height < 749 ? "16px" : "18px"};
  font-weight: 600;
  letter-spacing: 0.2px;
  text-align: center;
  color: ${({ active }) =>
    active ? colors.buttons.btnBlue : colors.grayScale.gray500};
`;
