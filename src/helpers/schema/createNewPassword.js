import * as yup from 'yup';
import i18next from "i18next";

const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()-=_+{}[\]|\\;:'",.<>/?]{8,64}$/;

export const createNewPassword = yup.object().shape({
  newPassword: yup
    .string()
    .matches(passwordRegex, {
      message: i18next.t('password_schema'),
      excludeEmptyString: true,
    })
    .required(i18next.t('required')),
  
  repeatNewPassword: yup
    .string()
    .oneOf([yup.ref('newPassword'), null], i18next.t('onboarding_passwords_dont_match')) // Проверка на совпадение
    .required(i18next.t('required')),
});
