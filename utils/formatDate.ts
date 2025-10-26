import moment from "moment";

export default function formatDate(date: string) {
  if(!date) {
    return 'Não existe'
  }
  return moment(date).format('DD/MM/YYYY')
}