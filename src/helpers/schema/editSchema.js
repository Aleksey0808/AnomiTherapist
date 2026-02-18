import * as Yup from 'yup';
import moment from 'moment';
import i18next from "i18next";

export const editSchema = Yup.object().shape({
  name: Yup.string()
    .matches(/^[\p{L}\s'-]+$/u, {
      message: i18next.t('name_error_only_letters'),
      excludeEmptyString: true,
    })
    .min(2, i18next.t('name_error_min'))
    .max(50, i18next.t('name_error_max'))
    .optional(),
  
    birthDate: Yup.string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, i18next.t('birth_date_format_error')) 
    .optional()
    .nullable()
    .test(i18next.t('date_format'), (value) => {
      if (!value) return true;
      return moment(value, "YYYY-MM-DD", true).isValid(); 
    }),

  email: Yup.string()
    .email(i18next.t('error_format_email'))
    .optional(),

  country: Yup.string()
    .optional(),

  number: Yup.string()
    .matches(/^\+?[1-9]\d{1,14}$/, i18next.t('error_format_number')) 
    .optional(),

  gender: Yup.string()
    .oneOf(['Male', 'Female', 'Non-binary', 'Unspecified'], i18next.t('gender_select'))
    .optional(),
});
