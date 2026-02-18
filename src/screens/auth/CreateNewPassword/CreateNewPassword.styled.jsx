import styled from 'styled-components/native';
import {Dimensions, Platform} from 'react-native';
import {colors} from '../../../utils/colors';

const {height} = Dimensions.get('screen');

export const Container = styled.View`
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${Platform.OS === 'ios' ? '12px' : '10px'};
  background-color: #ffff;
`;

export const HeaderContainer = styled.View`
  width: 100%;
  flex-direction: row;
  align-items: flex-start;
`;

export const ImageContainer = styled.View`
  align-items: center;
  justify-content: center;
  margin-top: ${height < 749 ? "14px" : "24px"};
  margin-bottom: ${height < 749 ? "20px" : "28px"};
`;

export const Circle = styled.View`
  width: ${({width}) => width};
  height: ${({height}) => height};
  background-color: ${({bgColor}) => bgColor};
  border-radius: 360px;
  align-items: center;
  justify-content: center;
`;

export const TickImg = styled.Image`
  width: 82px;
  height: 72px;
`;

export const MainContainer = styled.View`
  width: 100%;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

export const InpContainer = styled.View`
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding-right: 10px;
  padding-left: 10px;
  margin-top: ${height < 749 ? '10px' : Platform.OS === 'ios' ? '20px' : '14px'};
  margin-bottom: ${height < 749
    ? '10px'
    : Platform.OS === 'ios'
    ? '18px'
    : '18px'};
  height: 65px;
  border-radius: 15px;
  background-color: ${colors.grayScale.gray50};
  ${props => {
    if (props.border) {
      return `
        border: 1px solid #ff1010;
        background-color: rgba(253, 36, 36, 0.08);
    `;
    } else if (props.focus) {
      return `
        border: 1px solid #429DF0;
        background-color: rgba(36, 107, 253, 0.08);
    `;
    } else {
      return `
        border: 0px;
    `;
    }
  }}
`;

export const NewPasswordInput = styled.TextInput`
  flex: 1;
  padding-left: 16px;
  padding-right: 16px; 
  color:${colors.grayScale.gray900};
`;

export const FooterContainer = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: flex-end;
`;

export const ButtonView = styled.View`
  flex: 1;
  margin-top: ${height < 749
    ? '16px'
    : Platform.OS === 'ios'
    ? '24px'
    : '22px'};
  height: 60px;
  justify-content: center;
  align-items: center;
  border-radius: 100px;
`;

export const PageText = styled.Text`
  font-size: ${({size}) => size};
  color: ${({color}) => color || '#FFFFFF'};
  font-weight: ${({weight}) => weight};
  line-height: ${({height}) => height};
`;
