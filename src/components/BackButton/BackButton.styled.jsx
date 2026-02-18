import styled from 'styled-components/native';
import { colors } from '../../utils/colors';
export const ButtonBack = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
`;

export const BackText = styled.Text`
  margin-left: 16px;
  font-family: Roboto-Bold;
  font-weight: 700;
  font-size: 24px;
  color: ${colors.others.black};
`;
