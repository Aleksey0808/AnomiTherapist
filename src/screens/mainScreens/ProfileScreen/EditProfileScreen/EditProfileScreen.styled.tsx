import { Platform, Dimensions } from "react-native";
import styled from "styled-components/native";
import { colors } from "../../../../utils/colors";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const { height } = Dimensions.get('screen');


export const Form = styled.View`
  flex: 1;
  margin-top: ${height < 650 ? "14px" : Platform.OS === 'ios' ? '40px' : '16px'};
`;

export const Wrapper = styled.View`
  flex: 1;
  height: "100%";
  gap: 14px;
`;

export const InpContainer = styled.View`
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  height: ${height < 650 ? "50px" : '60px'};
  border-radius: 15px;
  border-width: 0.5px;
  border-color: ${colors.grayScale.gray500};
  padding: 0px 20px 0px 10px;
  width: 100%;
  ${props => {
    if (props.border) {
      return `
        border: 1px solid #ff1010;
        background-color: rgba(253, 36, 36, 0.08);
    `
    } else if (props.focus) {
      return `
        border: 1px solid #429DF0;
        background-color: rgba(36, 107, 253, 0.08);
    `
    } else {
      return
    }
  }}
`;

export const Input = styled.TextInput`
  padding: 10px;
  font-family: Roboto-Regular;
  font-size: ${hp('2%')}px;
  width: 100%;
  color:${colors.grayScale.gray900};
`;

export const ErrorContainer = styled.View`
  margin-left: ${wp('4')}px;
  justify-content: flex-start;
  align-items: flex-start;
`;

export const Error = styled.Text`
  justify-content: flex-start;
  align-items: flex-start;
  font-family: Roboto-Regular;
  font-size: ${hp('1.6%')}px;
  color: ${colors.alerts_status.error};
`;

export const DropDownContainer = styled.View`
  background-color: 'white';
  padding: 6px 0 6px 0 ;
`;

export const ButtonWrapper = styled.View`
  height: 60px;
  justify-content: flex-end;
  align-items: center;
  border-radius: 100px;
`;

