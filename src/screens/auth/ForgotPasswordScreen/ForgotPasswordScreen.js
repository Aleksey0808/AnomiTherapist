import {
  HeaderContainer,
  PageText,
  MainContainer,
  Circle,
  LockImg,
  ContactData,
  EmailImg,
  ContactDataText,
  ContinueButton,
  ImageContainer,
} from "./ForgotPasswordScreen.styled";
import BackButton from "../../../components/BackButton/BackButton";
import Lock from "../../../../assets/images/Lock.png";
import Email from "../../../../assets/images/Email.png";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { resetPasswordVerifyCode } from "../../../redux/auth/operations";
import { useTranslation } from "react-i18next";
import { SafeContainer } from "../../../components/SafeContainer/SafeContainer.tsx";
export const maskEmail = (email) => {
  const [username, domain] = email.split("@");

  const maskedUsername =
    username.slice(0, 3) +
    "*".repeat(3) +
    username.slice(username.length - 3, username.length);
  return maskedUsername + "@" + domain;
};

export const ForgotPasswordScreen = ({ navigation, route }) => {
  const { email } = route.params;
  const [type, setType] = useState(null);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const handleContactPress = () => {
    setType("Email");
  };

  const handleContinuePress = () => {
    dispatch(resetPasswordVerifyCode(email));
    navigation.navigate("VerificationCode", { email });
  };

  return (
    <SafeContainer>
      {/* <Container> */}
      <HeaderContainer>
        <BackButton text={t("onboarding_forgot_password")} />
        {/* <PageText
            size={'24px'}
            color={'#212121'}
            weight={700}
            height={'30px'}>
            Забули пароль
          </PageText> */}
      </HeaderContainer>
      <ImageContainer>
        <Circle width={"162px"} height={"162px"} bgColor={"#429DF0"}>
          <LockImg source={Lock} />
        </Circle>
      </ImageContainer>
      <MainContainer>
        <PageText size={"18px"} color={"#212121"} height={"25px"} weight={500}>
          {t("onboarding_select_how_to_rreset_password")}
        </PageText>
        <ContactData
          bordColor={type === "Email" ? "#429DF0" : "#EEEEEE"}
          onPress={handleContactPress}
        >
          <Circle width={"80px"} height={"80px"} bgColor={"#246BFD14"}>
            <EmailImg source={Email} />
          </Circle>
          <ContactDataText>
            <PageText
              size={"14px"}
              color={"#757575"}
              weight={500}
              height={"20px"}
            >
              Email:
            </PageText>
            <PageText
              size={"18px"}
              color={"#212121"}
              weight={700}
              height={"22px"}
            >
              {maskEmail(email)}
            </PageText>
          </ContactDataText>
        </ContactData>
      </MainContainer>
      <ContinueButton
        disabled={type === null}
        bgColor={type === null ? "#3062C8" : "#429DF0"}
        onPress={handleContinuePress}
      >
        <PageText color={"#FFFFFF"} size={"16px"} weight={700} height={"22px"}>
          {t("common_continue")}
        </PageText>
      </ContinueButton>
      {/* </Container> */}
    </SafeContainer>
  );
};
