import React, { useState } from 'react'
import {
	SafeContainer,
	AnotherContainer,
} from '../../../../utils/generalStyles.styled'
import BackButton from '../../../../components/BackButton/BackButton'
import { Platform } from 'react-native'
import { ROUTES } from '../../../../navigation/routes'
import { RootStackParamList } from '../../../../navigation/stackProps'
import { StackNavigationProp } from '@react-navigation/stack'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'
import { useTranslation } from 'react-i18next'
import {
	ScreenBox,
	ScreenTitle,
	Button,
	TextButton,
	RemoveButton,
	RemoveButtonText,
	PrivatePolicyView,
	GoBack,
	CloseText,
} from './SecurityScreen.styled'
import Arrow from '../../../../../assets/icons/Arrow'
import { WebView } from 'react-native-webview'
import Back from '../../../../../assets/icons/Back'

type Props = StackScreenProps<RootStackParamList, ROUTES.SECURITY>

const policy =
	'https://drive.google.com/file/d/1CB7VXfkjGDgRsudCgCwZebvJgoHtKe1s/view'
const usingRules = 'https://terms.anomi.online/' // TODO need link
const publicOffert = 'https://terms.anomi.online/'

export const SecurityScreen = () => {
	const navigation = useNavigation<StackNavigationProp<RootStackParamList>>()
	const [isLoading, setIsLoading] = useState(false)
	const [selectedText, setSelectedText] = useState<string>('')
	const [selectedUrl, setSelectedUrl] = useState<string>('')
	const { t } = useTranslation()

	const handleLoadingEnd = () => {
		setIsLoading(false)
	}

	const handleWebsiteOpen = (text: string, url: any) => {
		setSelectedText(text)
		setSelectedUrl(url)
		setIsLoading(true)
	}

	return (
		<SafeContainer>
			<AnotherContainer>
				<BackButton text={t('security')} />
				<ScreenBox
					onPress={() => handleWebsiteOpen('Політика конфіденційності', policy)}
				>
					<ScreenTitle>{t('private_policy')}</ScreenTitle>
					<Arrow />
				</ScreenBox>

				<ScreenBox
					onPress={() => handleWebsiteOpen('Умови використання', usingRules)}
				>
					<ScreenTitle>{t('using_rules')}</ScreenTitle>
					<Arrow />
				</ScreenBox>

				<ScreenBox
					onPress={() => handleWebsiteOpen('Публічна оферта', publicOffert)}
				>
					<ScreenTitle>{t('public_offert')}</ScreenTitle>
					<Arrow />
				</ScreenBox>
				<Button onPress={() => navigation.navigate(ROUTES.CHANGE_PASSWORD)}>
					<TextButton>{t('change_password')}</TextButton>
				</Button>
				<RemoveButton onPress={() => navigation.navigate(ROUTES.DELETE_REASON)}>
					<RemoveButtonText>{t('remove_account')}</RemoveButtonText>
				</RemoveButton>
			</AnotherContainer>
			{isLoading && (
				<PrivatePolicyView>
					<GoBack
						onPress={handleLoadingEnd}
						style={{ marginTop: Platform.OS === 'ios' ? 59 : 0 }}
					>
						<Back />
						<CloseText>{selectedText}</CloseText>
					</GoBack>
					<WebView
						source={{ uri: policy || usingRules || publicOffert }}
						decelerationRate={200}
					/>
				</PrivatePolicyView>
			)}
		</SafeContainer>
	)
}
