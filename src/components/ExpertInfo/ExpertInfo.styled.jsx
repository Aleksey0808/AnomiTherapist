import styled from 'styled-components/native'
import { colors } from '../../utils/colors'
import ReadMore from '@fawazahmed/react-native-read-more'
import { Platform, Dimensions } from 'react-native'
import {
	widthPercentageToDP as wp,
	heightPercentageToDP as hp,
} from 'react-native-responsive-screen'

const { height } = Dimensions.get('screen')

export const AboutMe = styled.View`
	margin-top: 10px;
	margin-bottom: ${height < 749
		? '6px'
		: Platform.OS === 'ios'
		? '10px'
		: '8px'};
`

export const Title = styled.Text`
	font-family: Roboto-Bold;
	font-size: ${hp('2.5%')}px;
	font-weight: 700;
	margin-bottom: ${height < 749
		? '4px'
		: Platform.OS === 'ios'
		? '8px'
		: '6px'};
	color: ${colors.grayScale.gray900};
`
export const SubTitle = styled(ReadMore)`
	font-family: Roboto-Regular;
	font-size: ${hp('2%')}px;
	font-weight: 500;
	margin-bottom: ${height < 749
		? '6px'
		: Platform.OS === 'ios'
		? '10px'
		: '8px'};
	color: ${colors.grayScale.gray900};
`

export const Text = styled.Text`
	font-family: Roboto-Medium;
	font-size: 18px;
	letter-spacing: 0.2px;
	margin-bottom: 12px;
	line-height: 28px;
	color: ${colors.grayScale.gray900};
`
