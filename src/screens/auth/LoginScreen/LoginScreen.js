import { useState, useEffect } from "react";
import {
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  SafeAreaView,
} from "react-native";
import { useDispatch } from "react-redux";
import { logIn } from "../../../redux/auth/operations";
import { Formik } from "formik";
import { loginSchema } from "../../../helpers/schema/loginSchema";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import { Button } from "../../../components/Button/Button";
import BackButton from "../../../components/BackButton/BackButton";
import { SafeContainer, Container } from "../../../utils/generalStyles.styled";
import {
  // Container,
  Header,
  Logo,
  Title,
  Form,
  InpContainer,
  Input,
  ErrorContainer,
  Error,
  CheckboxContainer,
  ButtonView,
  Forgot,
  Footer,
  InputBox,
} from "./LoginScreen.styled";

import RegistrationLogo from "../../../../assets/images/registration/RegistrationLogo.png";
import Mail from "../../../../assets/icons/Mail";
import Password from "../../../../assets/icons/Password";
import Eye from "../../../../assets/icons/Eye";
import {
  clearUserEmail,
  getCheckStatus,
  getUserEmail,
  storeCheckStatus,
  storeUserEmail,
} from "../../../components/StoreAndGetRememberMe/StoreAndGetRememberMe";
import { showToast } from "../../../helpers/toast/showToast";
import i18next from "i18next";
import { useTranslation } from "react-i18next";
import { colors } from "../../../utils/colors";

export const LoginScreen = ({ navigation }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocus, setIsFocus] = useState("");
  const [state, setState] = useState({ userInfo: null, error: null });
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [initialEmail, setInitialEmail] = useState();
  const [emailLoaded, setEmailLoaded] = useState(false);
  const [checked, setChecked] = useState();

  useEffect(() => {
    const fetchValuesFormStorage = async () => {
      try {
        const { emailValue } = await getUserEmail();
        const { checkValue } = await getCheckStatus();
        setChecked(checkValue);
        setInitialEmail(emailValue);
        setEmailLoaded(true);
        if (!checkValue) {
          clearUserEmail();
        }
      } catch (error) {
        console.error("Error fetching checkValue or email:", error);
      }
    };
    fetchValuesFormStorage();
  }, []);

  const handleCheckboxPress = async () => {
    setChecked(!checked);
    await storeCheckStatus(!checked);
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    emailLoaded && (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeContainer>
          <Container style={{ marginTop: isFocus ? -80 : 0, flex: 1 }}>
            <Header>
              <BackButton />
            </Header>

            <Logo source={RegistrationLogo} />
            <Title>{t("login")}</Title>
            <Form style={{ marginHorizontal: 15, flex: 1 }}>
              <Formik
                initialValues={{
                  email: checked ? initialEmail : "",
                  password: "",
                }}
                validationSchema={loginSchema}
                onSubmit={(values, { resetForm }) => {
                  setInitialEmail(values.email);
                  storeUserEmail(values.email);
                  dispatch(logIn(values));
                  setIsFocus(false);
                  Keyboard.dismiss();
                  // resetForm({ value: '' })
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
                  <InputBox>
                    <View style={{ width: "100%" }}>
                      <InpContainer
                        style={{ marginHorizontal: 25 }}
                        border={touched.email && errors.email}
                        focus={isFocus === "email"}
                      >
                        <Mail color={isFocus === "email"} />
                        <Input
                          name="email"
                          onChangeText={handleChange("email")}
                          value={values.email}
                          keyboardType="email-address"
                          placeholder={t("common_email_2")}
                          placeholderTextColor={colors.grayScale.gray500}
                          autoCapitalize="none"
                          onFocus={() => {
                            setIsFocus("email");
                          }}
                          onBlur={() => {
                            setIsFocus(false);
                            setFieldTouched("email");
                          }}
                        />
                      </InpContainer>
                      <ErrorContainer>
                        {touched.email && errors.email && (
                          <Error>{errors.email}</Error>
                        )}
                      </ErrorContainer>
                      <InpContainer
                        style={{ marginHorizontal: 25 }}
                        border={touched.password && errors.password}
                        focus={isFocus === "password"}
                      >
                        <Password color={isFocus === "password"} />
                        <Input
                          name="password"
                          value={values.password}
                          onChangeText={handleChange("password")}
                          type={showPassword ? "text" : "password"}
                          placeholder={t("onboarding_password")}
                          secureTextEntry={!showPassword}
                          placeholderTextColor={colors.grayScale.gray500}
                          onFocus={() => {
                            setIsFocus("password");
                          }}
                          onBlur={() => {
                            setIsFocus(false);
                            setFieldTouched("password");
                          }}
                        />
                        <TouchableOpacity onPress={toggleShowPassword}>
                          <Eye color={showPassword} />
                        </TouchableOpacity>
                      </InpContainer>
                      <ErrorContainer>
                        {touched.password && errors.password && (
                          <Error>{errors.password}</Error>
                        )}
                      </ErrorContainer>

                      <CheckboxContainer style={{ marginHorizontal: 25 }}>
                        <BouncyCheckbox
                          size={24}
                          fillColor="#429DF0"
                          unfillColor="#fff"
                          innerIconStyle={{
                            borderRadius: 5,
                          }}
                          iconStyle={{
                            borderColor: "#429DF0",
                            borderWidth: 2,
                            borderRadius: 5,
                          }}
                          text={t("onboarding_remember_me")}
                          textStyle={{
                            textDecorationLine: "none",
                            fontFamily: "Roboto-Medium",
                            color: "#212121",
                          }}
                          isChecked={checked}
                          onPress={() => handleCheckboxPress()}
                        />
                      </CheckboxContainer>
                    </View>
                    <Footer>
                      <ButtonView style={{ marginHorizontal: 25 }}>
                        <Button
                          disabled={!isValid}
                          isSubmitting={true}
                          onPress={handleSubmit}
                          text={t("login")}
                        />
                      </ButtonView>
                      <TouchableOpacity
                        onPress={() => {
                          if (!values.email) {
                            showToast("err", i18next.t("need_email"));
                            return;
                          }
                          navigation.navigate("ForgotPassword", {
                            email: values.email,
                          });
                        }}
                      >
                        <Forgot>{`${t("onboarding_forgot_password")}?`}</Forgot>
                      </TouchableOpacity>
                    </Footer>
                  </InputBox>
                )}
              </Formik>
            </Form>
          </Container>
        </SafeContainer>
      </TouchableWithoutFeedback>
    )
  );
};
