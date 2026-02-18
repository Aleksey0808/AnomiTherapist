import React, { useState } from "react";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { selectIsError } from "../../../../../redux/auth/selectors";
import { SafeContainer, AnotherContainer } from "../../../../../utils/generalStyles.styled";
import BackButton from "../../../../../components/BackButton/BackButton";
import { Button } from "../../../../../components/Button/Button";
import { useTranslation } from "react-i18next";
import { changePassword } from "../../../../../helpers/schema/changePassword";
import { AppDispatch } from "../../../../../redux/store";
import { updatePassword } from "../../../../../redux/auth/operations";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../../../../navigation/stackProps";
import { ROUTES } from "../../../../../navigation/routes";

import {
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Platform,
  Keyboard,
  TouchableOpacity,
} from "react-native";
import Lock from "../../../../../../assets/icons/Lock";
import Eye from "../../../../../../assets/icons/Eye";
import {
  InpContainer,
  ImageContainer,
  Circle,
  TickImg,
  MainContainer,
  PageText,
  NewPasswordInput,
  ErrorContainer,
  Error,
  FooterContainer,
  ButtonView,
} from "./ChangePasswordScreen.styled";
import { ChangePasswordModal } from "../../../../../components/Modal/Modal";
import {colors} from "../../../../../utils/colors";

export const ChangePasswordScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const isError = useSelector(selectIsError);
  const { t } = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);
  const [showPassword, setShowPassword] = useState({
    oldPassword: false,
    newPassword: false,
  });
  const [isFocus, setIsFocus] = useState<string | false | null>(null);
  const dispatch = useDispatch<AppDispatch>();
console.log("sdfsdfsdf", isError);

  const toggleShowPassword = (type: string) => {
    switch (type) {
      case "oldPassword":
        setShowPassword((prev) => ({
          ...prev,
          oldPassword: !prev.oldPassword,
        }));
        break;
      case "newPassword":
        setShowPassword((prev) => ({
          ...prev,
          newPassword: !prev.newPassword,
        }));
        break;
      default:
        setShowPassword((prev) => prev);
    }
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
    <SafeContainer>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <AnotherContainer>
            <BackButton text={t("change_password")} />
            <ImageContainer>
              <Circle width={"188px"} height={"188px"} bgColor={"#429DF0"}>
                <TickImg
                  resizeMode="cover"
                  source={require("../../../../../../assets/images/Tick.png")}
                />
              </Circle>
            </ImageContainer>

            <MainContainer>
              <PageText
                size={"18px"}
                color={"#212121"}
                weight={500}
                height={"25px"}
              >
                {t("change_password")}
              </PageText>
              <Formik
                initialValues={{
                  oldPassword: "",
                  newPassword: "",
                }}
                validationSchema={changePassword}
                onSubmit={(values, { resetForm }) => {
                  const changePassword = {
                    oldPassword: values.oldPassword,
                    newPassword: values.newPassword,
                  };
                  dispatch(updatePassword(changePassword));
                  setIsFocus(null);
                  Keyboard.dismiss();
                  setTimeout(() => {
                    if(isError) {
                      setModalVisible(false)
                      return console.log("error");
                      
                    }
                    setModalVisible(true);
                  }, 2000);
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
                      style={{ marginHorizontal: 14 }}
                      border={touched.newPassword && errors.newPassword}
                      focus={isFocus === "oldPassword"}
                    >
                      <Lock />
                      <NewPasswordInput
                        onChangeText={handleChange("oldPassword")}
                        value={values.oldPassword}
                        placeholder={t("old_password")}
                        placeholderTextColor={colors.grayScale.gray500}
                        secureTextEntry={!showPassword.oldPassword}
                        onFocus={() => {
                          setIsFocus("oldPassword");
                        }}
                        onBlur={() => {
                          setIsFocus(false);
                          setFieldTouched("oldPassword");
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => toggleShowPassword("oldPassword")}
                      >
                        <Eye color={showPassword.oldPassword} />
                      </TouchableOpacity>
                    </InpContainer>
                    <ErrorContainer>
                      {touched.oldPassword && errors.oldPassword && (
                        <Error>{errors.oldPassword}</Error>
                      )}
                    </ErrorContainer>
                    <InpContainer
                      style={{ marginHorizontal: 14 }}
                      border={touched.oldPassword && errors.oldPassword}
                      focus={isFocus === "newPassword"}
                    >
                      <Lock />
                      <NewPasswordInput
                        onChangeText={handleChange("newPassword")}
                        value={values.newPassword}
                        placeholder={t("new_password")}
                        placeholderTextColor={colors.grayScale.gray500}
                        secureTextEntry={!showPassword.newPassword}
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
                    <ErrorContainer>
                      {touched.newPassword && errors.newPassword && (
                        <Error>{errors.newPassword}</Error>
                      )}
                    </ErrorContainer>
                    <FooterContainer>
                      <ButtonView>
                        <Button
                          // disabled={!isValid}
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
          </AnotherContainer>
        </TouchableWithoutFeedback>
      
      <ChangePasswordModal
        isVisible={modalVisible}
        onClose={closeModal}
        onPress={() => navigation.navigate(ROUTES.HOME)}
      />
    </SafeContainer>
    </KeyboardAvoidingView>
  );
};
