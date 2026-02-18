import * as yup from 'yup';
import i18next from "i18next";

export const changePassword = yup.object().shape({
  oldPassword: yup
    .string()
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()-=_+{}[\]|\\;:'",.<>/?]{8,64}$/,
      {
        message:
          i18next.t('password_schema'),
        excludeEmptyString: true,
      },
    )
    .required(i18next.t('required')),
    newPassword: yup
    .string()
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()-=_+{}[\]|\\;:'",.<>/?]{8,64}$/,
      {
        message:
        i18next.t('password_schema'),
        excludeEmptyString: true,
      },
    )
    .required(i18next.t('required')),
});