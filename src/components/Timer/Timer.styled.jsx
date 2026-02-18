import styled from 'styled-components/native';
import {colors} from '../../utils/colors';

export const ResendText = styled.Text`
  font-family: Roboto-Medium;
  font-weight: 500;
  font-size: 18px;
  text-align: center;
  letter-spacing: 0.2px;
  color: ${colors.grayScale.gray900};
`;

export const Time = styled(ResendText)`
  font-family: Roboto-Medium;
  font-weight: 500;
  font-size: 18px;
  text-align: center;
  letter-spacing: 0.2px;
  color: ${colors.main.primary};
`;
