import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SafeContainer, AnotherContainer } from "../../../../../utils/generalStyles.styled";
import {
  Img,
  PasswordText,
  InpContainer,
  NewPasswordInput,
  Error,
  ErrorContainer,
  FooterContainer,
  ButtonView,
} from "./EnterPasswordScreen.styled";
import BackButton from "../../../../../components/BackButton/BackButton";
import { Button } from "../../../../../components/Button/Button";
import { Formik } from "formik";
import Eye from "../../../../../../assets/icons/Eye";
import Lock from "../../../../../../assets/icons/Lock";
import { ROUTES } from "../../../../../navigation/routes";
import { RootStackParamList } from "../../../../../navigation/stackProps";
import { StackNavigationProp } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";
import { AppDispatch } from "../../../../../redux/store";
import { useTranslation } from "react-i18next";
import {
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  TouchableOpacity,
} from "react-native";

import { deletePassword } from "../../../../../helpers/schema/deleteAccountPassword";
import { deleteAccount } from "../../../../../redux/auth/operations";
import {
  selectIsError,
} from "../../../../../redux/auth/selectors";
import { DeleteAccountModal } from "../../../../../components/Modals/Modals";
import {colors} from "../../../../../utils/colors";

type Props = StackScreenProps<RootStackParamList, ROUTES.ENTER_PASSWORD>;

export const EnterPassword = ({ route }: Props) => {
  const { t } = useTranslation();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [showPassword, setShowPassword] = useState({
    deletePassword: false,
  });
  const isError = useSelector(selectIsError);
  const [isFocus, setIsFocus] = useState<string | false | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const dispatch = useDispatch<AppDispatch>();


  const closeModal = () => {
    setModalVisible(false);
  };

  const toggleShowPassword = (type: string) => {
    switch (type) {
      case "deletePassword":
        setShowPassword((prev) => ({
          ...prev,
          deletePassword: !prev.deletePassword,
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
          <AnotherContainer>
            <BackButton text={t("enter_your_password")} />
            <Img
              source={require("../../../../../../assets/images/DeleteAccount.png")}
            />
            <PasswordText>{t("enter_password_text")}</PasswordText>
            <Formik
            initialValues={{
              deletePassword: "",
            }}
            onSubmit={(values, { resetForm }) => {
              const deleteValues = { password: values.deletePassword, reason: route.params.reason }
              dispatch(deleteAccount(deleteValues));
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

        <>
          <InpContainer
            style={{ marginHorizontal: 10 }}
            border={touched.deletePassword && errors.deletePassword}
            focus={isFocus === "deletePassword"}
          >
            <Lock />
            <NewPasswordInput
              onChangeText={handleChange("deletePassword")}
              value={values.deletePassword}
              placeholder={t("enter_your_password")}
              placeholderTextColor={colors.grayScale.gray500}
              secureTextEntry={!showPassword.deletePassword}
              onFocus={() => {
                setIsFocus("deletePassword");
              }}
              onBlur={() => {
                setIsFocus(false);
                setFieldTouched("deletePassword");
              }}
            />
            <TouchableOpacity
              onPress={() => toggleShowPassword("deletePassword")}
            >
              <Eye color={showPassword.deletePassword} />
            </TouchableOpacity>
          </InpContainer>
          <ErrorContainer>
            {touched.deletePassword && errors.deletePassword && (
              <Error>{errors.deletePassword}</Error>
            )}
          </ErrorContainer>
        </>


      <FooterContainer>
        <ButtonView>
          <Button onPress={handleSubmit} text={t("delete_account")} />
        </ButtonView>
      </FooterContainer>
    </>
    )}
  </Formik>

          </AnotherContainer>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
      {/* <DeleteAccountModal
        isVisible={modalVisible}
        onClose={closeModal}
        onPress={() => navigation.navigate(ROUTES.HOME)}
      /> */}
    </SafeContainer>
  );
};
