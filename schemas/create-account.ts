import * as yup from 'yup'

export const create_account_schema = yup.object({
  email: yup.string().email('E-mail inválido').required('Campo obrigatório'),
  name: yup.string().required('Campo obrigatório'),
  password: yup.string().required('Campo obrigatório'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), undefined], 'As senhas não coincidem')
    .required('Campo obrigatório')
}).required()