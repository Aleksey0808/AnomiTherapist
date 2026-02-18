import * as yup from 'yup'

export const infoSchema = yup.object().shape({
    name: yup
    .string()
    .matches(/[a-zA-Zа-яА-Я\u0410-\u042F\u0430-\u044F\_]+/g, {
      message: "Ім'я може містити лише літери і апостроф.",
      excludeEmptyString: true,
    })
    .required("обов'язкове поле"),
    year: yup
    .string()
    .required("обов'язкове поле"),
    gender: yup
    .string()
    .required("обов'язкове поле"),
    problems: yup
    .string()
    .required("обов'язкове поле"),
})
