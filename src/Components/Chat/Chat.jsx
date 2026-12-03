import { useContext, useEffect, useRef, useState } from "react"
import { Link } from "react-router"
import { ContactContext } from "../../Context/ContactContext"
import { ContactDetailContext } from "../../Context/ContactDetailContext"
import { AuthContext } from "../../Context/AuthContext"
import NavRail from "../NavRail/NavRail"
import ChatFilters from "../ChatFilters/ChatFilters"
import { filtrarContactos } from "../ChatFilters/filtros"
import "./Chat.css"

//Envoltorio comun para los iconos SVG (Lucide, licencia ISC)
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

//Normaliza el texto para que la busqueda ignore mayusculas y acentos
function normalizar(texto) {
  return (texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

//Ultimo mensaje de una conversacion (o texto por defecto si no hay)
function ultimoMensaje(contact) {
  const mensajes = contact.mensajes || []
  if (mensajes.length === 0) return "Sin mensajes"
  return mensajes[mensajes.length - 1].contenido
}

//Resalta las coincidencias del buscador dentro de un mensaje
function TextoResaltado({ texto, termino }) {
  const terminoNormalizado = normalizar(termino)
  if (!terminoNormalizado) return texto

  const textoNormalizado = normalizar(texto)
  const partes = []
  let desde = 0
  let indice = textoNormalizado.indexOf(terminoNormalizado)

  while (indice !== -1) {
    if (indice > desde) {
      partes.push(texto.slice(desde, indice))
    }
    partes.push(
      <mark key={indice}>
        {texto.slice(indice, indice + terminoNormalizado.length)}
      </mark>
    )
    desde = indice + terminoNormalizado.length
    indice = textoNormalizado.indexOf(terminoNormalizado, desde)
  }

  if (desde < texto.length) {
    partes.push(texto.slice(desde))
  }

  return partes
}

//Inicial del nombre para el avatar
function inicial(nombre) {
  return (nombre || "?").trim().charAt(0).toUpperCase()
}

//Opciones del menu del boton "+" (adjuntar), igual que en WhatsApp Web
const attachItems = [
  {
    id: "fotos",
    label: "Fotos y videos",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      </>
    )
  },
  {
    id: "camara",
    label: "Cámara",
    icon: (
      <>
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
        <circle cx="12" cy="13" r="3" />
      </>
    )
  },
  {
    id: "documento",
    label: "Documento",
    icon: (
      <>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <path d="M10 9H8" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
      </>
    )
  },
  {
    id: "contacto",
    label: "Contacto",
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
    id: "ubicacion",
    label: "Ubicación",
    icon: (
      <>
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle cx="12" cy="10" r="3" />
      </>
    )
  },
  {
    id: "encuesta",
    label: "Encuesta",
    icon: (
      <>
        <path d="M8 6h13" />
        <path d="M8 12h13" />
        <path d="M8 18h13" />
        <path d="M3 6h.01" />
        <path d="M3 12h.01" />
        <path d="M3 18h.01" />
      </>
    )
  },
  {
    id: "sticker",
    label: "Sticker",
    icon: (
      <>
        <path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9l6-6V5a2 2 0 0 0-2-2Z" />
        <path d="M14 21v-4a2 2 0 0 1 2-2h4" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <path d="M9 9h.01" />
        <path d="M15 9h.01" />
      </>
    )
  }
]

//Opciones del menu de tres puntos, igual que en WhatsApp Web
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
  const { contacts, sendMessage, markAsRead } = useContext(ContactContext)
  const { contact_selected } = useContext(ContactDetailContext)
  const { logout, user } = useContext(AuthContext)

  //Foto del usuario que responde (con un avatar por defecto)
  const fotoPropia = user?.foto || "/avatars/yo.svg"

  const [texto, setTexto] = useState("")
  const [busquedaAbierta, setBusquedaAbierta] = useState(false)
  const [busqueda, setBusqueda] = useState("")
  const [filtroActivo, setFiltroActivo] = useState("todos")
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [attachAbierto, setAttachAbierto] = useState(false)
  const [aviso, setAviso] = useState("")

  const mensajesRef = useRef(null)
  const menuRef = useRef(null)
  const busquedaRef = useRef(null)
  const attachRef = useRef(null)

  const mensajes = contact_selected?.mensajes || []

  //Aplica el filtro de la bandeja (Todos, No leidos, Favoritos, Grupos)
  const contactosFiltrados = filtrarContactos(contacts, filtroActivo)

  //La busqueda trabaja solo dentro de la conversacion abierta
  const termino = normalizar(busqueda.trim())
  const mensajesVisibles = termino
    ? mensajes.filter((msg) => normalizar(msg.contenido).includes(termino))
    : mensajes

  //Limpiar la busqueda y el mensaje al cambiar de contacto
  useEffect(() => {
    setTexto("")
    setBusqueda("")
    setBusquedaAbierta(false)
    setAttachAbierto(false)
  }, [contact_selected?.id])

  //Al abrir una conversacion se marca como leida
  useEffect(() => {
    if (contact_selected?.id) markAsRead(contact_selected.id)
  }, [contact_selected?.id, markAsRead])

  //Bajar el scroll al final cuando se abre una conversacion o llega un mensaje
  useEffect(() => {
    const contenedor = mensajesRef.current
    if (contenedor) {
      contenedor.scrollTop = contenedor.scrollHeight
    }
  }, [contact_selected?.id, mensajes.length])

  //Al buscar dentro del chat, mostrar los resultados desde el principio
  useEffect(() => {
    if (!termino) return
    const contenedor = mensajesRef.current
    if (contenedor) contenedor.scrollTop = 0
  }, [termino])

  //Enfocar el buscador cuando se abre
  useEffect(() => {
    if (busquedaAbierta) busquedaRef.current?.focus()
  }, [busquedaAbierta])

  //Cerrar el menu al hacer click afuera o al presionar Escape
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

  //Cerrar el menu de adjuntar al hacer click afuera o con Escape
  useEffect(() => {
    if (!attachAbierto) return

    const handleClick = (e) => {
      if (attachRef.current && !attachRef.current.contains(e.target)) {
        setAttachAbierto(false)
      }
    }
    const handleKey = (e) => {
      if (e.key === "Escape") setAttachAbierto(false)
    }

    document.addEventListener("mousedown", handleClick)
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleClick)
      document.removeEventListener("keydown", handleKey)
    }
  }, [attachAbierto])

  //Ocultar el aviso automaticamente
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
    setAttachAbierto(false)

    if (item.id === "cerrar-sesion") {
      logout()
      return
    }

    //El resto de opciones todavia no tienen pantalla en el proyecto
    setAviso(item.label + ": próximamente")
  }

  const handleAttachClick = (item) => {
    setAttachAbierto(false)

    //Las opciones de adjuntar todavia no estan implementadas
    setAviso(item.label + ": próximamente")
  }

  const handleMicClick = () => {
    setAviso("Grabar mensaje de voz: próximamente")
  }

  const handleEmojiClick = () => {
    setAviso("Emojis: próximamente")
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
    setAttachAbierto(false)
  }

  return (
    <div className={"chat" + (contact_selected ? " chat--open" : "")}>
      <NavRail/>

      {/* Lista de contactos con su ultimo mensaje */}
      <aside className="chat__list">
        <header className="chat__list-header">
          <h1>Contactos</h1>
        </header>

        <ChatFilters
          value={filtroActivo}
          onChange={setFiltroActivo}
          contacts={contacts}
        />

        <div className="chat__contacts">
          {contactosFiltrados.length === 0 ? (
            <p className="chat__contacts-empty">
              {filtroActivo === "todos"
                ? "No hay chats"
                : "No hay chats en este filtro"}
            </p>
          ) : (
            contactosFiltrados.map((contact) => (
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
                  {contact.foto ? (
                    <img src={contact.foto} alt="" />
                  ) : (
                    inicial(contact.nombre)
                  )}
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
                  <span className="chat__contact-last">
                    {ultimoMensaje(contact)}
                  </span>
                </span>
              </Link>
            ))
          )}
        </div>

      </aside>

      {/* Conversacion del contacto seleccionado */}
      <section className="chat__conversation">
        {contact_selected ? (
          <>
            <header className="chat__header">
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
                    placeholder="Buscar en este chat"
                    aria-label="Buscar palabras en este chat"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") cerrarBusqueda()
                    }}
                  />

                  {termino && (
                    <span
                      className="chat__search-count"
                      title={
                        mensajesVisibles.length +
                        (mensajesVisibles.length === 1
                          ? " mensaje encontrado"
                          : " mensajes encontrados")
                      }
                      aria-live="polite"
                    >
                      {mensajesVisibles.length}
                    </span>
                  )}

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
                  <Link
                    className="chat__back"
                    to="/"
                    aria-label="Volver a contactos"
                  >
                    ←
                  </Link>
                  <span className="chat__avatar">
                    {contact_selected.foto ? (
                      <img
                        src={contact_selected.foto}
                        alt={"Foto de " + contact_selected.nombre}
                      />
                    ) : (
                      inicial(contact_selected.nombre)
                    )}
                  </span>
                  <div className="chat__header-info">
                    <h2>{contact_selected.nombre}</h2>
                    <p>{contact_selected.estado}</p>
                  </div>
                </>
              )}

              <div className="chat__header-actions">
                {!busquedaAbierta && (
                  <button
                    type="button"
                    className="chat__icon-btn"
                    onClick={() => {
                      setMenuAbierto(false)
                      setAttachAbierto(false)
                      setBusquedaAbierta(true)
                    }}
                    aria-label="Buscar en este chat"
                    title="Buscar en este chat"
                  >
                    <Icon>
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </Icon>
                  </button>
                )}

                <div className="chat__menu" ref={menuRef}>
                  <button
                    type="button"
                    className={
                      "chat__icon-btn" +
                      (menuAbierto ? " chat__icon-btn--active" : "")
                    }
                    onClick={() => {
                      setAttachAbierto(false)
                      setMenuAbierto((abierto) => !abierto)
                    }}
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
            </header>

            <div className="chat__messages" ref={mensajesRef}>
              {mensajesVisibles.length === 0 ? (
                <p className="chat__messages-empty">
                  No se encontraron mensajes en este chat.
                </p>
              ) : (
                mensajesVisibles.map((msg, index) => {
                  const esMio = msg.autor === "YO"
                  return (
                    <div
                      key={index}
                      className={
                        "chat__message-row " +
                        (esMio
                          ? "chat__message-row--mine"
                          : "chat__message-row--other")
                      }
                    >
                      <div
                        className={
                          "chat__message " +
                          (esMio
                            ? "chat__message--mine"
                            : "chat__message--other")
                        }
                      >
                        <div
                          className={
                            "chat__message-sender" +
                            (esMio ? " chat__message-sender--mine" : "")
                          }
                        >
                          {!esMio && (
                            <span
                              className="chat__message-avatar"
                              aria-hidden="true"
                            >
                              {!contact_selected.esGrupo &&
                              contact_selected.foto ? (
                                <img src={contact_selected.foto} alt="" />
                              ) : (
                                <span className="chat__sender-initial">
                                  {inicial(msg.autor)}
                                </span>
                              )}
                            </span>
                          )}

                          <span className="chat__message-author">
                            {esMio ? "Yo" : msg.autor}
                          </span>

                          {esMio && (
                            <span
                              className="chat__message-avatar"
                              aria-hidden="true"
                            >
                              <img src={fotoPropia} alt="" />
                            </span>
                          )}
                        </div>
                        <p>
                          <TextoResaltado
                            texto={msg.contenido}
                            termino={termino}
                          />
                        </p>
                        <small>
                          {msg.fecha}
                          {esMio && msg.estado ? " · " + msg.estado : ""}
                        </small>
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            <form className="chat__form" onSubmit={handleSubmit}>
              <div className="chat__composer">
                <button
                  type="button"
                  className="chat__composer-btn"
                  onClick={handleEmojiClick}
                  aria-label="Emojis"
                  title="Emojis"
                >
                  <Icon>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                    <line x1="9" y1="9" x2="9.01" y2="9" />
                    <line x1="15" y1="9" x2="15.01" y2="9" />
                  </Icon>
                </button>

                <div className="chat__attach" ref={attachRef}>
                  <button
                    type="button"
                    className={
                      "chat__composer-btn" +
                      (attachAbierto ? " chat__composer-btn--active" : "")
                    }
                    onClick={() => {
                      setMenuAbierto(false)
                      setAttachAbierto((abierto) => !abierto)
                    }}
                    aria-label="Adjuntar"
                    title="Adjuntar"
                    aria-haspopup="menu"
                    aria-expanded={attachAbierto}
                  >
                    <Icon>
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </Icon>
                  </button>

                  {attachAbierto && (
                    <div
                      className="chat__attach-menu"
                      role="menu"
                      aria-label="Adjuntar archivo"
                    >
                      {attachItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          className="chat__attach-item"
                          onClick={() => handleAttachClick(item)}
                        >
                          <Icon>{item.icon}</Icon>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <input
                  type="text"
                  className="chat__composer-input"
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  placeholder="Escribí un mensaje"
                  aria-label="Escribí un mensaje"
                />

                {texto.trim() ? (
                  <button
                    type="submit"
                    className="chat__composer-btn chat__composer-btn--send"
                    aria-label="Enviar mensaje"
                    title="Enviar mensaje"
                  >
                    <Icon>
                      <path d="m22 2-7 20-4-9-9-4Z" />
                      <path d="M22 2 11 13" />
                    </Icon>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="chat__composer-btn"
                    onClick={handleMicClick}
                    aria-label="Grabar mensaje de voz"
                    title="Grabar mensaje de voz"
                  >
                    <Icon>
                      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="22" />
                    </Icon>
                  </button>
                )}
              </div>
            </form>
          </>
        ) : (
          <div className="chat__placeholder">
            <h2>WhatsApp Web</h2>
            <p>Seleccioná un contacto de la lista para abrir el chat.</p>
          </div>
        )}
      </section>

      {aviso && (
        <p className="chat__toast" role="status" aria-live="polite">
          {aviso}
        </p>
      )}
    </div>
  )
}
