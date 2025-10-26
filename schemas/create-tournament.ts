import * as yup from 'yup'

export const create_tournament_schema = yup.object({
  title: yup.string().required("Campo obrigatório."),
  description: yup.string().notRequired(),
  isPublic: yup.boolean().required("Campo obrigatório."),
  startDate: yup.string().required("Campo obrigatório."),
  endDate: yup.string().notRequired(),
  slotsLimit: yup.string().required("Campo obrigatório."),
  totalRounds: yup.string().required("Campo obrigatório.")
}).required()