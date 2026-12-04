import { useContext, useEffect, useRef, useState } from "react"
import { Link } from "react-router"
import { AuthContext } from "../../Context/AuthContext"
import ChatIcon from "../ChatIcon/ChatIcon"
import { inicial } from "../ChatConversation/chatUtils"

const menuItems = [
  {
    id: "info-contacto",
    label: "Info. del contacto",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </>
    )
  },
  {
    id: "nuevo-grupo",
    label: "Nuevo grupo",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    )
  },
  {
    id: "nueva-comunidad",
    label: "Nueva comunidad",
    icon: (
      <>
        <path d="M18 21a8 8 0 0 0-16 0" />
        <circle cx="10" cy="8" r="5" />
        <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
      </>
    )
  },
  {
    id: "destacados",
    label: "Mensajes destacados",
    icon: (
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
    )
  },
  {
    id: "seleccionar-chats",
    label: "Seleccionar chats",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="m9 12 2 2 4-4" />
      </>
    )
  },
  {
    id: "cerrar-sesion",
    label: "Cerrar sesión",
    separador: true,
    icon: (
      <>
        <path d="m16 17 5-5-5-5" />
        <path d="M21 12H9" />
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      </>
    )
  }
]

export default function ChatHeader({
  contact,
  searchOpen,
  onOpenSearch,
  onCloseSearch,
  searchTerm,
  onSearchTermChange,
  resultCount,
  onAviso,
  onOpenInfo
}) {
  const { logout } = useContext(AuthContext)

  const [menuAbierto, setMenuAbierto] = useState(false)

  const menuRef = useRef(null)
  const busquedaRef = useRef(null)

  useEffect(() => {
    if (searchOpen) busquedaRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    if (!menuAbierto) return

    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuAbierto(false)
      }
    }
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuAbierto(false)
    }

    document.addEventListener("mousedown", handleClick)
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleClick)
      document.removeEventListener("keydown", handleKey)
    }
  }, [menuAbierto])

  const handleMenuClick = (item) => {
    setMenuAbierto(false)

    if (item.id === "info-contacto") {
      onOpenInfo?.()
      return
    }

    if (item.id === "cerrar-sesion") {
      logout()
      return
    }

    onAviso(item.label + ": próximamente")
  }

  return (
    <header className="chat__header">
      {searchOpen ? (
        <div className="chat__search">
          <button
            type="button"
            className="chat__icon-btn"
            onClick={onCloseSearch}
            aria-label="Cerrar búsqueda"
            title="Cerrar búsqueda"
          >
            <ChatIcon>
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </ChatIcon>
          </button>

          <input
            ref={busquedaRef}
            type="text"
            className="chat__search-input"
            placeholder="Buscar en este chat"
            aria-label="Buscar palabras en este chat"
            value={searchTerm}
            onChange={(e) => onSearchTermChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onCloseSearch()
            }}
          />

          {searchTerm.trim() && (
            <span
              className="chat__search-count"
              title={
                resultCount +
                (resultCount === 1
                  ? " mensaje encontrado"
                  : " mensajes encontrados")
              }
              aria-live="polite"
            >
              {resultCount}
            </span>
          )}

          {searchTerm && (
            <button
              type="button"
              className="chat__icon-btn"
              onClick={() => onSearchTermChange("")}
              aria-label="Borrar búsqueda"
              title="Borrar búsqueda"
            >
              <ChatIcon>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </ChatIcon>
            </button>
          )}
        </div>
      ) : (
        <>
          <Link
            className="chat__back"
            to="/home"
            aria-label="Volver a contactos"
          >
            ←
          </Link>
          <button
            type="button"
            className="chat__avatar chat__avatar--button"
            onClick={onOpenInfo}
            aria-label={"Ver información de " + contact.nombre}
            title="Información del contacto"
          >
            {contact.foto ? (
              <img
                src={contact.foto}
                alt={"Foto de " + contact.nombre}
              />
            ) : (
              inicial(contact.nombre)
            )}
          </button>
          <button
            type="button"
            className="chat__header-info chat__header-info--button"
            onClick={onOpenInfo}
            aria-label={"Ver información de " + contact.nombre}
            title="Información del contacto"
          >
            <h2>{contact.nombre}</h2>
            <p>{contact.estado}</p>
          </button>
        </>
      )}

      <div className="chat__header-actions">
        {!searchOpen && (
          <button
            type="button"
            className="chat__icon-btn"
            onClick={() => {
              setMenuAbierto(false)
              onOpenSearch()
            }}
            aria-label="Buscar en este chat"
            title="Buscar en este chat"
          >
            <ChatIcon>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </ChatIcon>
          </button>
        )}

        <div className="chat__menu" ref={menuRef}>
          <button
            type="button"
            className={
              "chat__icon-btn" +
              (menuAbierto ? " chat__icon-btn--active" : "")
            }
            onClick={() => setMenuAbierto((abierto) => !abierto)}
            aria-label="Menú"
            title="Menú"
            aria-haspopup="menu"
            aria-expanded={menuAbierto}
          >
            <ChatIcon>
              <circle cx="12" cy="5" r="1" />
              <circle cx="12" cy="12" r="1" />
              <circle cx="12" cy="19" r="1" />
            </ChatIcon>
          </button>

          {menuAbierto && (
            <div
              className="chat__menu-list"
              role="menu"
              aria-label="Menú de chats"
            >
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  className={
                    "chat__menu-item" +
                    (item.separador
                      ? " chat__menu-item--separated"
                      : "")
                  }
                  onClick={() => handleMenuClick(item)}
                >
                  <ChatIcon>{item.icon}</ChatIcon>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
