import BackButton from '../../../../components/BackButton/BackButton';
import { useEffect, useState  } from 'react';  
import { RadioButton } from '../../../../helpers/radioButton/radioButton';
import { Button } from '../../../../components/Button/Button';
import { 
  Container, 
  Title, 
  TextOfReason, 
  Input, 
  Btn, 
  TextBtn, 
  VerifyModal, 
  ModalTitle, 
  ModalDescription 
} from './CancelVisitScreen.styled'

import { useDispatch } from "react-redux";
import { Dimensions, FlatList, View, Image, SafeAreaView } from "react-native";
import { consultationCanceled } from "../../../../redux/expert/expertOperations";
import { selectOneExpert, selectIsError } from "../../../../redux/expert/expertSelectors";
import { useSelector } from "react-redux";
import { MainModal } from "../../../../components/MainModal/MainModal";
import { useTranslation } from 'react-i18next';

export const CancelVisitScreen = ({navigation, route}) => {
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const isError = useSelector(selectIsError);
    const [modalVisible, setModalVisible] = useState(false);
    const [value, onChangeText] = useState('');
    const [reason, setReason] = useState('');
    const [isLiked, setIsLiked] = useState([
        { id: 1, value: true, name: t('i_have_another_meeting'), selected: false },
        { id: 2, value: false, name: t('i_cant_be_at_the_meeting'), selected: false },
        { id: 3, value: false, name: t('i_have_an_activity_that_cannot_be_left_behind'), selected: false },
        { id: 4, value: false, name: t('i_dont_want_to_tell'), selected: false },
        { id: 5, value: false, name: t('others'), selected: false }
      ]);

      const onRadioBtnClick = (item) => {
        let updatedState = isLiked.map((isLikedItem) =>
          isLikedItem.id === item.id
            ? { ...isLikedItem, selected: true }
            : { ...isLikedItem, selected: false }
        );
        setIsLiked(updatedState);
      };

      const onClick = (params) => {
        dispatch(consultationCanceled(params));
        setModalVisible(true);
    };

    const showModal = (boolean) => {
        setModalVisible(boolean);
      };
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <Container
        style={{
          paddingHorizontal: 24
        }}
        >
            <BackButton text={t('cancel_a_meeting')} />
            <Title>{t('reason_for_meeting_cancellation')}</Title>

            {isLiked.map((item) => (
              <RadioButton
                onPress={() => {
                  onRadioBtnClick(item)
                  setReason(item.name)
                }}
                selected={item.selected}
                key={item.id}
              >
                <TextOfReason>
                  {item.name}
                </TextOfReason> 
    
              </RadioButton>
            ))}  
            {reason === t('others') && 
            <Input
            multiline
            rows={7}
            numberOfLines={7}
            maxLength={80}
            onChangeText={text => onChangeText(text)}
            value={value}
            placeholder={t('state_your_reason')}
            placeholderTextColor={colors.grayScale.gray500}
            style={{textAlignVertical: "top"}}
            />
            }
          <Button 
          text={t('cancel')}
          bg={"#429DF0"}
          disabled={reason ? false : true}
          onPress={()=> reason === "Інші" ? 
          onClick({...route.params, value}) : 
          onClick({...route.params, reason}) }
        />  
        {modalVisible && (
              <MainModal modalVisible={modalVisible} showModal={showModal}>
                {isError ? 
                <VerifyModal>
                  <Image
                    source={require("../../../../../assets/images/rejectConsult.png")}
                  />
                  <ModalTitle>{t('oops_failed')}</ModalTitle>
                  <ModalDescription>
                  {t('not_possible_to_cancel_a_meeting_try_again')}
                  </ModalDescription>
                </VerifyModal> :
                <VerifyModal>
                <Image
                  source={require("../../../../../assets/images/reschedule.png")}
                />
                <ModalTitle>{t('congratulations')}</ModalTitle>
                <ModalDescription>
                {t('meeting_canceled_successfully')}
                </ModalDescription>
              </VerifyModal>
                }
                
                <Btn
                 onPress={() => navigation.navigate("Home")}
                 style={{marginHorizontal: 24, marginBottom: 14}}
                ><TextBtn>{t('on_main_screen')}</TextBtn>
                </Btn>
              </MainModal>
            )}
        </Container>
      </SafeAreaView>
        
    )
}
