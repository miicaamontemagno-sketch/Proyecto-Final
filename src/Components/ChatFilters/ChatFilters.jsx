import { FILTROS } from "./filtros"
import "./ChatFilters.css"

export default function ChatFilters({ value, onChange, contacts = [] }) {
  const noLeidos = contacts.filter((contact) => contact.no_leido).length

  return (
    <div className="chat-filters" role="group" aria-label="Filtrar chats">
      {FILTROS.map((filtro) => {
        const activo = value === filtro.id
        return (
          <button
            key={filtro.id}
            type="button"
            className={
              "chat-filters__chip" +
              (activo ? " chat-filters__chip--active" : "")
            }
            onClick={() => onChange(filtro.id)}
            aria-pressed={activo}
          >
            <span>{filtro.label}</span>
            {filtro.id === "no-leidos" && noLeidos > 0 && (
              <span className="chat-filters__badge">{noLeidos}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
