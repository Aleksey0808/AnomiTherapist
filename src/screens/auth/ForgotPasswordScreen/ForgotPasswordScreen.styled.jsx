import styled from 'styled-components/native';
import {Platform} from 'react-native';

export const HeaderContainer = styled.View`
  width: 100%;
  flex-direction: row;
  align-items: flex-start;
`;

export const ImageContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

export const MainContainer = styled.View`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

export const Circle = styled.View`
  width: ${({width}) => width};
  height: ${({height}) => height};
  background-color: ${({bgColor}) => bgColor};
  border-radius: 360px;
  align-items: center;
  justify-content: center;
`;

export const LockImg = styled.Image`
  width: 52px;
  height: 82px;
`;

export const ContactData = styled.TouchableOpacity`
  width: 100%;
  flex-direction: row;
  align-items: center;
  border-width: 3px;
  border-radius: 30px;
  border-color: ${({bordColor}) => bordColor};
  margin: ${Platform.OS === 'ios' ? '12px' : '10px'};
  padding: 20px;
`;

export const ContactDataText = styled.View`
  flex-direction: column;
  margin-left: 20px;
`;

export const ContinueButton = styled.TouchableOpacity`
  width: 100%;
  background-color: ${({bgColor}) => bgColor};
  border-radius: 100px;
  align-items: center;
  justify-content: center;
  padding: 18px;
  margin-bottom: 15px;
`;

export const EmailImg = styled.Image`
  width: 27px;
  height: 24px;
`;

export const PageText = styled.Text`
  font-size: ${({size}) => size};
  color: ${({color}) => color || '#FFFFFF'};
  font-weight: ${({weight}) => weight};
  line-height: ${({height}) => height};
`;
