import { useContext, useEffect, useRef, useState } from "react"
import { Link } from "react-router"
import { ContactContext } from "../../Context/ContactContext"
import { ContactDetailContext } from "../../Context/ContactDetailContext"
import { AuthContext } from "../../Context/AuthContext"
import NavRail from "../NavRail/NavRail"
import "./Chat.css"

function Icon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function normalizar(texto) {
  return (texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

function ultimoMensaje(contact) {
  const mensajes = contact.mensajes || []
  if (mensajes.length === 0) return "Sin mensajes"
  return mensajes[mensajes.length - 1].contenido
}

function mensajeCoincidente(contact, termino) {
  if (!termino) return null
  const mensajes = contact.mensajes || []
  for (let i = mensajes.length - 1; i >= 0; i--) {
    if (normalizar(mensajes[i].contenido).includes(termino)) {
      return mensajes[i].contenido
    }
  }
  return null
}

function inicial(nombre) {
  return (nombre || "?").trim().charAt(0).toUpperCase()
}

const menuItems = [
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

export default function Chat() {
  const { contacts, sendMessage } = useContext(ContactContext)
  const { contact_selected } = useContext(ContactDetailContext)
  const { logout } = useContext(AuthContext)

  const [texto, setTexto] = useState("")
  const [busquedaAbierta, setBusquedaAbierta] = useState(false)
  const [busqueda, setBusqueda] = useState("")
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [aviso, setAviso] = useState("")

  const mensajesRef = useRef(null)
  const menuRef = useRef(null)
  const busquedaRef = useRef(null)

  const mensajes = contact_selected?.mensajes || []

  const termino = normalizar(busqueda.trim())
  const contactosFiltrados = termino
    ? contacts.filter(
        (contact) =>
          normalizar(contact.nombre).includes(termino) ||
          (contact.mensajes || []).some((msg) =>
            normalizar(msg.contenido).includes(termino)
          )
      )
    : contacts

  useEffect(() => {
    setTexto("")
  }, [contact_selected?.id])

  useEffect(() => {
    const contenedor = mensajesRef.current
    if (contenedor) {
      contenedor.scrollTop = contenedor.scrollHeight
    }
  }, [contact_selected?.id, mensajes.length])

  useEffect(() => {
    if (busquedaAbierta) busquedaRef.current?.focus()
  }, [busquedaAbierta])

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

  useEffect(() => {
    if (!aviso) return
    const timer = setTimeout(() => setAviso(""), 2500)
    return () => clearTimeout(timer)
  }, [aviso])

  const cerrarBusqueda = () => {
    setBusquedaAbierta(false)
    setBusqueda("")
  }

  const handleMenuClick = (item) => {
    setMenuAbierto(false)

    if (item.id === "cerrar-sesion") {
      logout()
      return
    }

    setAviso(item.label + ": próximamente")
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!contact_selected || texto.trim() === "") return

    sendMessage(contact_selected.id, {
      autor: "YO",
      contenido: texto.trim(),
      estado: "ENVIADO",
      fecha: "Ahora"
    })
    setTexto("")
  }

  return (
    <div className={"chat" + (contact_selected ? " chat--open" : "")}>
      <NavRail/>

      <aside className="chat__list">
        <header className="chat__list-header">
          {busquedaAbierta ? (
            <div className="chat__search">
              <button
                type="button"
                className="chat__icon-btn"
                onClick={cerrarBusqueda}
                aria-label="Cerrar búsqueda"
                title="Cerrar búsqueda"
              >
                <Icon>
                  <path d="m12 19-7-7 7-7" />
                  <path d="M19 12H5" />
                </Icon>
              </button>

              <input
                ref={busquedaRef}
                type="text"
                className="chat__search-input"
                placeholder="Buscar un chat o iniciar uno nuevo"
                aria-label="Buscar palabras en los chats"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") cerrarBusqueda()
                }}
              />

              {busqueda && (
                <button
                  type="button"
                  className="chat__icon-btn"
                  onClick={() => setBusqueda("")}
                  aria-label="Borrar búsqueda"
                  title="Borrar búsqueda"
                >
                  <Icon>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </Icon>
                </button>
              )}
            </div>
          ) : (
            <>
              <h1>Contactos</h1>
              <div className="chat__header-actions">
                <button
                  type="button"
                  className="chat__icon-btn"
                  onClick={() => {
                    setMenuAbierto(false)
                    setBusquedaAbierta(true)
                  }}
                  aria-label="Buscar en chats"
                  title="Buscar en chats"
                >
                  <Icon>
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </Icon>
                </button>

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
                    <Icon>
                      <circle cx="12" cy="5" r="1" />
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="12" cy="19" r="1" />
                    </Icon>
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
                          <Icon>{item.icon}</Icon>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </header>

        <div className="chat__contacts">
          {contactosFiltrados.length === 0 ? (
            <p className="chat__contacts-empty">
              No se encontraron chats
            </p>
          ) : (
            contactosFiltrados.map((contact) => {
              const coincidencia = mensajeCoincidente(contact, termino)
              return (
                <Link
                  key={contact.id}
                  to={"/contact/" + contact.id}
                  className={
                    "chat__contact" +
                    (contact_selected?.id === contact.id
                      ? " chat__contact--active"
                      : "")
                  }
                >
                  <span className="chat__contact-avatar">
                    {inicial(contact.nombre)}
                  </span>
                  <span className="chat__contact-body">
                    <span className="chat__contact-top">
                      <span className="chat__contact-name">
                        {contact.nombre}
                      </span>
                      <span className="chat__contact-time">
                        {contact.ultima_conexion}
                      </span>
                    </span>
                    <span
                      className={
                        "chat__contact-last" +
                        (coincidencia ? " chat__contact-last--match" : "")
                      }
                    >
                      {coincidencia || ultimoMensaje(contact)}
                    </span>
                  </span>
                </Link>
              )
            })
          )}
        </div>

        {aviso && (
          <p className="chat__toast" role="status" aria-live="polite">
            {aviso}
          </p>
        )}
      </aside>

      <section className="chat__conversation">
        {contact_selected ? (
          <>
            <header className="chat__header">
              <Link className="chat__back" to="/" aria-label="Volver a contactos">
                ←
              </Link>
              <span className="chat__avatar">
                {inicial(contact_selected.nombre)}
              </span>
              <div className="chat__header-info">
                <h2>{contact_selected.nombre}</h2>
                <p>{contact_selected.estado}</p>
              </div>
            </header>

            <div className="chat__messages" ref={mensajesRef}>
              {mensajes.map((msg, index) => {
                const esMio = msg.autor === "YO"
                return (
                  <div
                    key={index}
                    className={
                      "chat__message " +
                      (esMio ? "chat__message--mine" : "chat__message--other")
                    }
                  >
                    <p>{msg.contenido}</p>
                    <small>
                      {msg.fecha}
                      {esMio && msg.estado ? " · " + msg.estado : ""}
                    </small>
                  </div>
                )
              })}
            </div>

            <form className="chat__form" onSubmit={handleSubmit}>
              <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escribí un mensaje"
                aria-label="Escribí un mensaje"
              />
              <button type="submit">Enviar</button>
            </form>
          </>
        ) : (
          <div className="chat__placeholder">
            <h2>WhatsApp Web</h2>
            <p>Seleccioná un contacto de la lista para abrir el chat.</p>
          </div>
        )}
      </section>
    </div>
  )
}
