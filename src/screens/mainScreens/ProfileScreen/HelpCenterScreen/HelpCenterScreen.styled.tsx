import styled from "styled-components/native";
import { Dimensions } from "react-native";
import { colors } from "../../../../utils/colors";

const { height } = Dimensions.get("screen");

export const CategoryButtonsList = styled.FlatList`
  margin-top: 20px;
  margin-bottom: 10px;
`;

export const CategoryButton = styled.TouchableOpacity<{ active: boolean }>`
  padding: ${height < 749 ? "0 25px 10px 16px" : "0 30px 10px 0"};
  width: ${height < 749 ? "220px" : "230px"};
  justify-content: center;
  align-items: center;
  border-bottom-width: 2px;
  border-color: ${({ active }) =>
    active ? colors.buttons.btnBlue : colors.grayScale.gray200};
`;

export const CategoryButtonText = styled.Text<{ active: boolean }>`
  font-family: Roboto-Medium;
  font-size: ${height < 749 ? "16px" : "18px"};
  font-weight: 600;
  letter-spacing: 0.2px;
  text-align: center;
  color: ${({ active }) =>
    active ? colors.buttons.btnBlue : colors.grayScale.gray500};
`;

export const SocialBox = styled.View`
  padding: 14px 0;
`;

export const SocialView = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: 22px 14px;
  margin-bottom: 20px;
  border-radius: 12px;
  background-color: ${colors.others.white};
`;
export const SocialName = styled.Text`
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: 18px;
  margin-left: 14px;
  color: ${colors.grayScale.gray900};
`