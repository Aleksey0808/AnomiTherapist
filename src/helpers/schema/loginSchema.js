import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .matches(/[a-zA-Zа-яА-Я\u0410-\u042F\u0430-\u044F\_]+/g, {
      message: 'Недійсна електронна адреса',
      excludeEmptyString: true,
    })
    .required("обов'язкове поле"),
  password: yup
    .string()
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()-=_+{}[\]|\\;:'",.<>/?]{8,64}$/,
      {
        message:
          'Пароль повинен містити латинські літери, цифри, знаки і без пробілів у різному регістрі, від 8 до 64 символів.',
        excludeEmptyString: true,
      },
    )
    .required("обов'язкове поле"),
});
