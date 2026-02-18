import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from "react-native";
import {
  Circle,
  FooterContainer,
  HeaderContainer,
  ImageContainer,
  MainContainer,
  NewPasswordInput,
  InpContainer,
  PageText,
  TickImg,
  ButtonView,
} from "./CreateNewPassword.styled";
import { Container } from "../../../utils/generalStyles.styled";
import BackButton from "../../../components/BackButton/BackButton";
import Tick from "../../../../assets/images/Tick.png";
import Lock from "../../../../assets/icons/Lock.js";
import { Formik } from "formik";
import { setNewPassword } from "../../../redux/auth/operations";
import React, { useState } from "react";
import { Button } from "../../../components/Button/Button";
import { useDispatch } from "react-redux";
import Eye from "../../../../assets/icons/Eye";
import { useTranslation } from "react-i18next";
import { SafeContainer } from "../../../components/SafeContainer/SafeContainer.tsx";
import { colors } from "../../../utils/colors.jsx";
import { createNewPassword } from "../../../helpers/schema/createNewPassword.js";
import { showToast } from "../../../helpers/toast/showToast.js";

const { height } = Dimensions.get("screen");

export const CreateNewPassword = ({ route }) => {
  const { email, verCode } = route.params;
  const [showPassword, setShowPassword] = useState({
    newPassword: false,
    repeatNewPassword: false,
  });
  const [isFocus, setIsFocus] = useState(null);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const toggleShowPassword = (type) => {
    switch (type) {
      case "newPassword":
        setShowPassword((prev) => ({
          ...prev,
          newPassword: !prev.newPassword,
        }));
        break;
      case "repeatNewPassword":
        setShowPassword((prev) => ({
          ...prev,
          repeatNewPassword: !prev.repeatNewPassword,
        }));
        break;
      default:
        setShowPassword((prev) => prev);
    }
  };

  return (
    <SafeContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <Container>
            <HeaderContainer>
              <BackButton text={t("onboarding_create_new_password")} />
            </HeaderContainer>
            <ImageContainer>
              <Circle
                width={height < 749 ? "170px" : "188px"}
                height={height < 749 ? "170px" : "188px"}
                bgColor={"#429DF0"}
              >
                <TickImg resizeMode="cover" source={Tick} />
              </Circle>
            </ImageContainer>
            <MainContainer>
              <PageText
                size={"18px"}
                color={"#212121"}
                weight={500}
                height={"25px"}
              >
                {t("onboarding_create_your_new_password")}
              </PageText>
              <Formik
                initialValues={{
                  newPassword: "",
                  repeatNewPassword: "",
                }}
                validationSchema={createNewPassword}
                onSubmit={(values, { resetForm }) => {
                  if (values.newPassword !== values.repeatNewPassword) {
                    return showToast(
                      "err",
                      t("common_error"),
                      t("onboarding_passwords_dont_match")
                    );
                  }
                  const newPassword = {
                    email,
                    password: values.newPassword,
                    verificationToken: verCode,
                  };
                  dispatch(setNewPassword(newPassword));
                  setIsFocus(null);
                  Keyboard.dismiss();
                }}
              >
                {({
                  handleChange,
                  handleSubmit,
                  values,
                  touched,
                  isValid,
                  errors,
                  setFieldTouched,
                }) => (
                  <>
                    <InpContainer
                      border={touched.newPassword && errors.newPassword}
                      focus={isFocus === "newPassword"}
                    >
                      <Lock />
                      <NewPasswordInput
                        name="newPassword"
                        onChangeText={handleChange("newPassword")}
                        value={values.newPassword}
                        placeholder={t("onboarding_new_password")}
                        type={showPassword.newPassword ? "text" : "password"}
                        secureTextEntry={!showPassword.newPassword}
                        placeholderTextColor={colors.grayScale.gray500}
                        onFocus={() => {
                          setIsFocus("newPassword");
                        }}
                        onBlur={() => {
                          setIsFocus(false);
                          setFieldTouched("newPassword");
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => toggleShowPassword("newPassword")}
                      >
                        <Eye color={showPassword.newPassword} />
                      </TouchableOpacity>
                    </InpContainer>
                    <InpContainer
                      border={touched.newPassword && errors.newPassword}
                      focus={isFocus === "repeatNewPassword"}
                    >
                      <Lock />
                      <NewPasswordInput
                        name="newPassword"
                        onChangeText={handleChange("repeatNewPassword")}
                        value={values.repeatNewPassword}
                        placeholder={t("onboarding_repeat_new_password")}
                        placeholderTextColor={colors.grayScale.gray500}
                        type={
                          showPassword.repeatNewPassword ? "text" : "password"
                        }
                        secureTextEntry={!showPassword.repeatNewPassword}
                        onFocus={() => {
                          setIsFocus("repeatNewPassword");
                        }}
                        onBlur={() => {
                          setIsFocus(false);
                          setFieldTouched("repeatNewPassword");
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => toggleShowPassword("repeatNewPassword")}
                      >
                        <Eye color={showPassword.repeatNewPassword} />
                      </TouchableOpacity>
                    </InpContainer>
                    <FooterContainer>
                      <ButtonView>
                        <Button
                          //bg={colors.buttons.btnBlue}
                          //disabled={!isValid}
                          //isSubmitting={true}
                          onPress={handleSubmit}
                          text={t("common_continue")}
                        />
                      </ButtonView>
                    </FooterContainer>
                  </>
                )}
              </Formik>
            </MainContainer>
          </Container>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeContainer>
  );
};
