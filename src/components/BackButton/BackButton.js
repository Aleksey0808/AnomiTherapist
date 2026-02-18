import {useNavigation} from '@react-navigation/native';
import {BackText, ButtonBack} from './BackButton.styled';
import Back from '../../../assets/icons/Back'

const BackButton = ({text = '', reset = () => {}}) => {
  const navigation = useNavigation();

  const onButtonClick = () => {
    navigation.goBack();
    reset();
  };

  return (
    <ButtonBack onPress={onButtonClick}>
      <Back />
      <BackText>{text}</BackText>
    </ButtonBack>
  );
};
export default BackButton;
