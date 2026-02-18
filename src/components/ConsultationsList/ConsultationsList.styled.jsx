import styled from "styled-components/native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { colors } from "../../utils/colors";

export const NotFoundTitle = styled.Text`
  margin-bottom: ${hp(1.4)}px;
  font-size: ${hp(2.8)}px;
  text-align: center;
`;

export const NotFoundText = styled.Text`
  font-family: Roboto-Regular;
  font-size: ${hp(2.15)}px;
  letter-spacing: 0.2px;
  text-align: center;
  color: ${colors.grayScale.gray900};
`;
export const NotFoundView = styled.View`
  padding: 100px 0;
`;
