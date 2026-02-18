import { Text, StyleSheet } from "react-native";
import {
  HeaderContainer,
  MainContainer,
  PageText,
  ContinueButton,
  FooterContainer,
} from "./CodeVerificationScreen.styled";
import BackButton from "../../../components/BackButton/BackButton";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { useState } from "react";
import { maskEmail } from "../ForgotPasswordScreen/ForgotPasswordScreen";
import { useDispatch } from "react-redux";
import { resetPasswordVerifyCode } from "../../../redux/auth/operations";
import { VerifyTimer } from "../../../components/Timer/VerifyTimer";
import { useTranslation } from "react-i18next";
import { SafeContainer } from "../../../components/SafeContainer/SafeContainer.tsx";
import { colors } from "../../../utils/colors.jsx";

const styles = StyleSheet.create({
  codeFieldRoot: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  cell: {
    width: "20%",
    lineHeight: 29,
    fontSize: 24,
    fontWeight: 700,
    borderWidth: 1,
    borderColor: "#EEEEEE",
    borderRadius: 16,
    backgroundColor: "#FAFAFA",
    textAlign: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginHorizontal: 10,
    color: colors.grayScale.gray900
  },
  focusCell: {
    borderColor: "#429DF0",
    backgroundColor: "#246BFD14",
  },
});

const CELL_COUNT = 4;

export const CodeVerificationScreen = ({ navigation, route }) => {
  const { email } = route.params;
  const [value, setValue] = useState("");

  // const [seconds, setSeconds] = useState(60);
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const resendCode = () => {
    dispatch(resetPasswordVerifyCode(email));
  };

  const handleContinuePress = () => {
    navigation.navigate("NewPassword", { email, verCode: value });
  };

  return (
    <SafeContainer>
      {/* <Container> */}
      <HeaderContainer>
        <BackButton text={t("code_checking")} />
      </HeaderContainer>
      <MainContainer>
        <PageText size={"18px"} color={"#212121"} weight={500} height={"25px"}>
          {`${t("onboarding_code_sended")} ${maskEmail(email)}`}
        </PageText>
        <CodeField
          autoFocus
          ref={ref}
          {...props}
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <Text
              key={index}
              style={[styles.cell, isFocused && styles.focusCell]}
              onLayout={getCellOnLayoutHandler(index)}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
        <VerifyTimer onPress={resendCode} />
      </MainContainer>
      <FooterContainer>
        <ContinueButton
          onPress={handleContinuePress}
          bgColor={value.length !== 4 ? "#3062C8" : "#429DF0"}
          disabled={value.length !== 4}
        >
          <PageText
            color={"#FFFFFF"}
            size={"16px"}
            weight={700}
            height={"22px"}
          >
            {t("common_continue")}
          </PageText>
        </ContinueButton>
      </FooterContainer>
      {/* </Container> */}
    </SafeContainer>
  );
};
