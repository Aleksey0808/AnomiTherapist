import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeContainer, AnotherContainer } from "../../../../utils/generalStyles.styled";
import BackButton from "../../../../components//BackButton/BackButton";
import { Formik } from "formik";
import { Button } from "../../../../components/Button/Button";
import { ROUTES } from "../../../../navigation/routes";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { gender } from "../../../../helpers/gender";
import { Dropdown } from "react-native-element-dropdown";
import { AppDispatch } from "../../../../redux/store";
import { StackNavigationProp, StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "../../../../navigation/stackProps";
import { editSchema } from "../../../../helpers/schema/editSchema";
import {
  Form,
  Wrapper,
  InpContainer,
  Input,
  ErrorContainer,
  Error,
  DropDownContainer,
  ButtonWrapper,
} from "./EditProfileScreen.styled";
import Mail from "../../../../../assets/icons/Mail";
import { DatePicker } from "../../../../components/DatePicker/DatePicker";
import { CountryInputNumber } from "../../../../components/CountryInputNumber/CountryInputNumber";
import { CountrySelector } from "../../../../components/CountrySelector/CountrySelector";
import { editProfile } from "../../../../redux/expert/expertOperations";
import { selectExpert } from "../../../../redux/auth/selectors";
import {colors} from "../../../../utils/colors";

type Props = StackScreenProps<RootStackParamList, ROUTES.EDIT_PROFILE>;

export const EditProfileScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const dispatch = useDispatch<AppDispatch>();
  const [isFocus, setIsFocus] = useState("");
  const [focus, setFocus] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [brsDay, setBrsDay] = useState("");
  const [country, setCountry] = useState("UKRAINE");
  const expert = useSelector(selectExpert);

  const handleDateFormat = (text) => {
    const cleaned = text.replace(/[^\d]/g, '');

    let formatted = cleaned;

    if (cleaned.length > 4) {
      formatted = `${cleaned.slice(0, 4)}.${cleaned.slice(4)}`;
    }
    if (cleaned.length > 6) {
      formatted = `${cleaned.slice(0, 4)}-${cleaned.slice(4, 6)}-${cleaned.slice(6)}`;
    }
    if (formatted.length > 10) {
      formatted = formatted.slice(0, 10);
    }

    setBrsDay(formatted);
};


  const handleDateChange = (date) => {
    setBrsDay(date);
  };

  const handlePhoneChange = (code: string, phone: string) => {
    setSelectedCountry(code);
    setPhoneNumber(phone); 
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeContainer style={styles.safeView}>
        <ScrollView contentContainerStyle={styles.scrollView}>
          <AnotherContainer style={styles.container}>
            <BackButton text={t("editing_information")} />
            <Form style={styles.form}>
              <Formik
                initialValues={{
                  firstName: expert.firstName || "",
                  lastName: expert.lastName || "",
                  // birthDate: "",
                  // email: expert.email,
                  country: country,
                  phone: "",
                  gender: expert.gender,
                }}
                validationSchema={editSchema}
                validateOnChange={true}  
                validateOnBlur={true}    
                onSubmit={(values) => {
                  // console.log('values', values);
                  setIsFocus(false);
                  Keyboard.dismiss();
                  dispatch(editProfile(values));
                  navigation.navigate(ROUTES.HOME);
                }}
                validateOnChange={true}  
                validateOnBlur={true}    
              >
                {({
                  handleChange,
                  handleSubmit,
                  values,
                  touched,
                  isValid,
                  errors,
                  setFieldTouched,
                  setFieldValue,
                }) => {
                  // console.log("touched:", touched);
                  // console.log("errors:", errors);
                   return (
                  <Wrapper>
                    <InpContainer
                      style={{ marginHorizontal: 2 }}
                      border={Boolean(touched.firstName && errors.firstName)}
                      focus={isFocus === "firstName"}
                    >
                      <Input
                        name="firstName"
                        onChangeText={handleChange("firstName")}
                        value={values.firstName}
                        keyboardType="default"
                        placeholder={t("common_name")}
                        placeholderTextColor={colors.grayScale.gray500}
                        onFocus={() => setIsFocus("firstName")}
                        onBlur={() => {
                          setIsFocus("");
                          setFieldTouched("firstName");
                        }}
                      />
                    </InpContainer>
                    <ErrorContainer>
                      {touched.firstName && errors.firstName && (
                        <Error>{errors.firstName}</Error>
                      )}
                    </ErrorContainer>
                    <InpContainer
                      style={{ marginHorizontal: 2 }}
                      border={Boolean(touched.lastName && errors.lastName)}
                      focus={isFocus === "lastName"}
                    >
                      <Input
                        name="lastName"
                        onChangeText={handleChange("lastName")}
                        value={values.lastName}
                        keyboardType="default"
                        placeholder={t("common_lastname")}
                        placeholderTextColor={colors.grayScale.gray500}
                        onFocus={() => setIsFocus("lastName")}
                        onBlur={() => {
                          setIsFocus("");
                          setFieldTouched("lastName");
                        }}
                      />
                    </InpContainer>
                    <ErrorContainer>
                      {touched.lastName && errors.lastName && (
                        <Error>{errors.lastName}</Error>
                      )}
                    </ErrorContainer>
                    {/* <InpContainer
                      style={{ marginHorizontal: 2 }}
                      border={touched.birthDate && errors.birthDate}
                      focus={isFocus === "birthDate"}
                    >
                      <Input
                        maxLength={10}
                        name="birthDate"
                        type="date"
                        // autoComplete="birthdate-full"
                        value={brsDay}
                        keyboardType="default"
                        placeholder={t("birth_date")}
                        placeholderTextColor={colors.grayScale.gray500}
                        onFocus={() => {
                          setIsFocus("birthDate")
                        } } 
                        onChangeText={(text) => {
                          handleDateFormat(text);
                          setFieldValue("birthDate", text);
                        }}
                        onBlur={() => {
                          setIsFocus("");
                          setFieldTouched("birthDate");
                        }}
                      />
                        <DatePicker
                          color={isFocus === "birthDate"}
                          dataBr={(date) => {
                            handleDateChange(date); 
                            setFieldValue("birthDate", date); 
                          } } initialDate={""} />
                    </InpContainer>
                    <ErrorContainer>
                      {touched.birthDate && errors.birthDate && (
                        <Error>{errors.birthDate}</Error>
                      )}
                    </ErrorContainer> */}
                    <InpContainer
                      style={{ marginHorizontal: 2 }}
                      border={touched.email && errors.email}
                      focus={isFocus === "email"}
                    >
                      <Input
                        type="mail"
                        name="email"
                        // onChangeText={handleChange("email")}
                        value={values.email}
                        keyboardType="email-address"
                        placeholder={expert.email}
                        placeholderTextColor={colors.grayScale.gray500}
                        onFocus={() => setIsFocus("email")}
                        onBlur={() => {
                          setIsFocus("");
                          setFieldTouched("email");
                        }}
                        editable={false}
                        selectTextOnFocus={false}
                      />
                      <Mail color={isFocus === "email"} />
                    </InpContainer>
                    <ErrorContainer>
                      {touched.email && errors.email && (
                        <Error>{errors.email}</Error>
                      )}
                    </ErrorContainer>
                    <CountrySelector
                      onSelectCountry={(country) => {
                        setCountry(country.nameEn);
                        handleChange("country")(country.nameEn);
                      }}
                    />
                     <CountryInputNumber
                      value={phoneNumber}
                      onChangeText={(code, phone) => {
                        handlePhoneChange(code, phone);
                        handleChange('phone')(code); 
                      }}
                    />
                    <DropDownContainer>
                      <Dropdown
                        style={[
                          styles.dropdown,
                          focus && { borderColor: "blue" },
                        ]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        containerStyle={styles.containerStyle}
                        itemTextStyle={{color: colors.grayScale.gray800}}
                        data={gender}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={!isFocus ? t("gender") : "..."}
                        // value={values.gender}
                        onFocus={() => setFocus(true)}
                        onBlur={() => setFocus(false)}
                        onChange={(item: any) => {
                          values.gender = item.valueEn;
                          setFocus(false);
                        }}
                      />
                      <ErrorContainer>
                        {touched.gender && errors.gender && (
                          <Error>{errors.gender}</Error>
                        )}
                      </ErrorContainer>
                    </DropDownContainer>
                    <View style={styles.flexGrow} />
                    <ButtonWrapper>
                      <Button onPress={handleSubmit} text={t("save")} />
                    </ButtonWrapper>
                  </Wrapper>
                )}
                }
               
              </Formik>
            </Form>
          </AnotherContainer>
        </ScrollView>
      </SafeContainer>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  safeView: {
    flex: 1,
  },
  scrollView: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  form: {
    flex: 1,
    justifyContent: 'space-between', 
  },
  flexGrow: {
    flexGrow: 1,
  },
  buttonWrapper: {
    justifyContent: 'flex-end',
    marginBottom: 20, 
  },
  dropdown: {
    height: 50,
    borderColor: "#9E9E9E",
    borderWidth: 0.5,
    borderRadius: 16,
    paddingHorizontal: 8,
  },
  placeholderStyle: {
    fontSize: 14,
    color:colors.grayScale.gray500,
  },
  selectedTextStyle: {
    fontSize: 14,
    color:colors.grayScale.gray900,
  },
  containerStyle: {
    borderRadius: 26,
  },
});
