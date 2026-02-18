import styled from 'styled-components/native'
import { colors } from '../../../../utils/colors'
import { Platform, Dimensions } from 'react-native'

const { height } = Dimensions.get('screen')

export const ScreenBox = styled.TouchableOpacity`
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20px;
	margin-top: 20px;
`

export const ScreenTitle = styled.Text`
	font-family: Roboto-Medium;
	font-size: 18px;
	font-weight: 600;
	line-height: 25.2px;
	letter-spacing: 0.2px;
	color: ${colors.grayScale.gray900};
`

export const Button = styled.TouchableOpacity`
	padding: ${height < 749 ? '16px 14px' : '18px 16px'};
	justify-content: center;
	align-items: center;
	align-self: stretch;
	border-radius: 100px;
	background: ${colors.main.primary100};
`

export const TextButton = styled.Text`
	color: ${colors.buttons.btnBlue};
	font-size: ${height < 749 ? '14px' : '16px'};
	font-weight: 700;
	line-height: 22.4px;
	letter-spacing: 0.2px;
`

export const RemoveButton = styled.TouchableOpacity`
	padding: ${height < 749 ? '16px 14px' : '18px 16px'};
	justify-content: center;
	align-items: center;
	align-self: stretch;
`

export const RemoveButtonText = styled.Text`
	font-size: 14px;
	font-weight: 400;
	line-height: 19.6px;
	letter-spacing: 0.2px;
	color: ${colors.grayScale.gray500};
`

export const Title = styled.Text`
	font-family: Roboto-Bold;
	font-size: ${height < 749 ? '16px' : '20px'};
	font-weight: 700;
	line-height: 24px; /* 24px */
	margin-top: 10px;
	margin-bottom: 10px;
	color: ${colors.grayScale.gray900};
`
export const TextOfReason = styled.Text`
	font-family: Roboto-Bold;
	font-size: 16px;
	font-weight: 500;
	letter-spacing: 0.2px;
	margin-left: 10px;
	color: ${colors.grayScale.gray900};
`

export const Btn = styled.TouchableOpacity`
	width: 100%;
	padding: 18px 16px;
	justify-content: center;
	align-items: center;
	margin-top: auto;
	border-radius: 100px;
	border-width: 1px;
	background-color: ${colors.buttons.btnBlue};
`

export const PrivatePolicyView = styled.View`
	flex: 1;
	position: absolute;
	width: 100%;
	height: 100%;
	background-color: #fff;
`
export const GoBack = styled.TouchableOpacity`
	flex-direction: row;
	align-items: center;
	margin-left: 18px;
	margin-bottom: 5px;
`

export const CloseText = styled.Text`
	font-family: Roboto-Bold;
	font-size: ${height < 749 ? '18px' : '24px'};
	color: ${colors.grayScale.gray900};
	margin-left: 10px;
`
