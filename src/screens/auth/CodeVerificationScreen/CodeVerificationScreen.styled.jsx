import styled from "styled-components/native";
import {Platform} from "react-native";


export const Container = styled.View`
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${Platform.OS === 'ios' ? '12px' : '10px'};
  background-color: #ffff;
`

export const HeaderContainer = styled.View`
  flex: 1;
  width: 100%;
  flex-direction: row;
  align-items: flex-start;
`

export const MainContainer = styled.View`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`

export const FooterContainer = styled.View`
  flex: 1;
  flex-direction: row;
  justify-content: center;
  align-items: flex-end;
`

export const ContinueButton = styled.TouchableOpacity`
  flex: 1;
  background-color: ${({bgColor}) => bgColor};
  border-radius: 100px;
  align-items: center;
  justify-content: center;
  padding: 18px;
  margin-bottom: 15px;
`

export const PageText = styled.Text`
  font-size: ${({ size }) => size};
  color: ${({ color }) => color || '#FFFFFF'};
  font-weight: ${({ weight }) => weight};
  line-height: ${({ height }) => height};
`;
