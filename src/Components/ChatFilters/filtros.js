//Filtros de la bandeja de entrada, igual que en WhatsApp Web
export const FILTROS = [
  { id: "todos", label: "Todos" },
  { id: "no-leidos", label: "No leídos" },
  { id: "favoritos", label: "Favoritos" },
  { id: "grupos", label: "Grupos" }
]

//Devuelve solo los contactos que corresponden al filtro elegido
export function filtrarContactos(contactos, filtro) {
  switch (filtro) {
    case "no-leidos":
      return contactos.filter((contact) => contact.no_leido)
    case "favoritos":
      return contactos.filter((contact) => contact.favorito)
    case "grupos":
      return contactos.filter((contact) => contact.esGrupo)
    default:
      return contactos
  }
}
