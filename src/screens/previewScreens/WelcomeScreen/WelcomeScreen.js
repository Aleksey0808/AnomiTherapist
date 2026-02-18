import { useEffect } from "react";
import {
  Container,
  Img,
  MainTitle,
  SmallText,
  Btn,
  BtnText,
} from "./WelcomeScreen.styled";
import Group from "../../../../assets/images/Group.png";
import { useTranslation } from "react-i18next";

export const WelcomeScreen = ({ navigation }) => {
  const {t} = useTranslation();
  useEffect(() => {
    navigation.addListener("beforeRemove", (e) => {
      e.preventDefault();
    });
  }, [navigation]);

  return (
    <Container>
      <Img source={Group} />
      <MainTitle>{t('welcome_title')}</MainTitle>
      <SmallText>{t('welcome_subtitle')}</SmallText>
      <Btn
        activeOpacity={0.8}
        onPress={() => navigation.navigate("Login")}
        style={{ marginHorizontal: 20 }}
      >
        <BtnText>{t('common_lets_begin')}</BtnText>
      </Btn>
    </Container>
  );
};

