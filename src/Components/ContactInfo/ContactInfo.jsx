import { useEffect, useState } from "react"
import ChatIcon from "../ChatIcon/ChatIcon"
import { inicial } from "../ChatConversation/chatUtils"
import "./ContactInfo.css"

const acciones = [
  {
    id: "llamar",
    label: "Llamar",
    icon: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    )
  },
  {
    id: "video",
    label: "Video",
    icon: (
      <>
        <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
        <rect x="2" y="6" width="14" height="12" rx="2" />
      </>
    )
  },
  {
    id: "buscar",
    label: "Buscar",
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>
    )
  },
  {
    id: "archivos",
    label: "Archivos y docs",
    icon: (
      <>
        <rect width="20" height="5" x="2" y="3" rx="1" />
        <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
        <path d="M10 12h4" />
      </>
    )
  }
]

//Contenido de las vistas de archivos y enlaces
const vistas = {
  archivos: {
    titulo: "Archivos y documentos",
    vacioTitulo: "No hay archivos todavía",
    vacioTexto:
      "Los documentos, fotos y videos que se compartan en este chat van a aparecer acá.",
    icono: (
      <>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <path d="M10 9H8" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
      </>
    )
  },
  enlaces: {
    titulo: "Enlaces",
    vacioTitulo: "No hay enlaces todavía",
    vacioTexto:
      "Los enlaces que se compartan en este chat van a aparecer acá.",
    icono: (
      <>
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </>
    )
  }
}

export default function ContactInfo({ contact, onClose, onSearch }) {
  const [aviso, setAviso] = useState("")
  const [vista, setVista] = useState("info")
  const [llamada, setLlamada] = useState(null)
  const [estadoLlamada, setEstadoLlamada] = useState("Llamando…")
  const [silenciado, setSilenciado] = useState(false)
  const [camaraApagada, setCamaraApagada] = useState(false)

  //Cerrar el panel con Escape (primero cierra la llamada o la vista interna)
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key !== "Escape") return

      if (llamada) {
        setLlamada(null)
        return
      }

      if (vista !== "info") {
        setVista("info")
        return
      }

      onClose()
    }

    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [llamada, vista, onClose])

  //Simula el timbre de la llamada
  useEffect(() => {
    if (!llamada) return

    setEstadoLlamada("Llamando…")
    const timer = setTimeout(() => setEstadoLlamada("Sin respuesta"), 6000)
    return () => clearTimeout(timer)
  }, [llamada])

  //Ocultar el aviso automaticamente
  useEffect(() => {
    if (!aviso) return
    const timer = setTimeout(() => setAviso(""), 2500)
    return () => clearTimeout(timer)
  }, [aviso])

  if (!contact) return null

  const iniciarLlamada = (tipo) => {
    setSilenciado(false)
    setCamaraApagada(false)
    setLlamada(tipo)
  }

  const terminarLlamada = () => {
    const tipo = llamada
    setLlamada(null)
    setAviso(
      tipo === "video"
        ? "Videollamada finalizada"
        : "Llamada finalizada"
    )
  }

  const handleAccion = (accion) => {
    if (accion.id === "llamar") {
      iniciarLlamada("audio")
      return
    }

    if (accion.id === "video") {
      iniciarLlamada("video")
      return
    }

    if (accion.id === "buscar") {
      onSearch?.()
      return
    }

    if (accion.id === "archivos") {
      setVista("archivos")
    }
  }

  //Llamada de voz o video (pantalla completa dentro del panel)
  if (llamada) {
    const esVideo = llamada === "video"

    return (
      <aside
        className="contact-info contact-info--call"
        aria-label={esVideo ? "Videollamada" : "Llamada de voz"}
      >
        <div className="contact-info__call">
          <p className="contact-info__call-kind">
            {esVideo ? "Videollamada" : "Llamada de voz"}
          </p>

          <span className="contact-info__call-photo">
            {contact.foto ? (
              <img src={contact.foto} alt={"Foto de " + contact.nombre} />
            ) : (
              <span className="contact-info__call-initial">
                {inicial(contact.nombre)}
              </span>
            )}
          </span>

          <h3>{contact.nombre}</h3>
          <p className="contact-info__call-status" aria-live="polite">
            {estadoLlamada}
          </p>

          <div className="contact-info__call-controls">
            <button
              type="button"
              className={
                "contact-info__call-btn" +
                (silenciado ? " contact-info__call-btn--active" : "")
              }
              onClick={() => setSilenciado((valor) => !valor)}
              aria-pressed={silenciado}
              aria-label={silenciado ? "Activar micrófono" : "Silenciar micrófono"}
              title={silenciado ? "Activar micrófono" : "Silenciar micrófono"}
            >
              <span className="contact-info__call-btn-icon">
                <ChatIcon>
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <path d="M12 19v3" />
                  {silenciado && <path d="m3 3 18 18" />}
                </ChatIcon>
              </span>
              <span>{silenciado ? "Micrófono" : "Silenciar"}</span>
            </button>

            <button
              type="button"
              className="contact-info__call-btn contact-info__call-btn--end"
              onClick={terminarLlamada}
              aria-label="Finalizar llamada"
              title="Finalizar llamada"
            >
              <span className="contact-info__call-btn-icon">
                <ChatIcon>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  <path d="m2 2 20 20" />
                </ChatIcon>
              </span>
              <span>Finalizar</span>
            </button>

            <button
              type="button"
              className={
                "contact-info__call-btn" +
                (camaraApagada ? " contact-info__call-btn--active" : "")
              }
              onClick={() => setCamaraApagada((valor) => !valor)}
              aria-pressed={camaraApagada}
              aria-label={
                esVideo
                  ? camaraApagada
                    ? "Activar cámara"
                    : "Apagar cámara"
                  : "Altavoz"
              }
              title={
                esVideo
                  ? camaraApagada
                    ? "Activar cámara"
                    : "Apagar cámara"
                  : "Altavoz"
              }
            >
              <span className="contact-info__call-btn-icon">
                <ChatIcon>
                  {esVideo ? (
                    <>
                      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
                      <rect x="2" y="6" width="14" height="12" rx="2" />
                      {camaraApagada && <path d="m2 2 20 20" />}
                    </>
                  ) : (
                    <>
                      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </>
                  )}
                </ChatIcon>
              </span>
              <span>{esVideo ? "Cámara" : "Altavoz"}</span>
            </button>
          </div>

          <small className="contact-info__call-note">
            Llamada de demostración
          </small>
        </div>
      </aside>
    )
  }

  const vistaActual = vista === "info" ? null : vistas[vista]

  return (
    <aside className="contact-info" aria-label="Información del contacto">
      <header className="contact-info__header">
        <button
          type="button"
          className="contact-info__icon-btn"
          onClick={() => {
            if (vista !== "info") {
              setVista("info")
              return
            }
            onClose()
          }}
          aria-label={
            vista !== "info"
              ? "Volver a la información del contacto"
              : "Cerrar información del contacto"
          }
          title={
            vista !== "info"
              ? "Volver a la información del contacto"
              : "Cerrar información del contacto"
          }
        >
          <ChatIcon>
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </ChatIcon>
        </button>

        <div className="contact-info__title">
          <h2>{vistaActual ? vistaActual.titulo : "Info. del contacto"}</h2>
        </div>
      </header>

      {vistaActual ? (
        <div className="contact-info__body">
          <div className="contact-info__content">
            <div className="contact-info__empty">
              <span className="contact-info__empty-icon">
                <ChatIcon>{vistaActual.icono}</ChatIcon>
              </span>
              <h3>{vistaActual.vacioTitulo}</h3>
              <p>{vistaActual.vacioTexto}</p>
            </div>

            <section className="contact-info__section">
              <h4>Compartir desde el chat</h4>
              <p className="contact-info__hint">
                Usá el botón “+” del cuadro de mensaje para adjuntar
                documentos, fotos o videos.
              </p>
            </section>
          </div>
        </div>
      ) : (
        <div className="contact-info__body">
          <div className="contact-info__content">
          <section className="contact-info__profile">
            <span className="contact-info__photo">
              {contact.foto ? (
                <img
                  src={contact.foto}
                  alt={"Foto de " + contact.nombre}
                />
              ) : (
                <span className="contact-info__photo-initial">
                  {inicial(contact.nombre)}
                </span>
              )}
            </span>

            <h3>{contact.nombre}</h3>
            <p>{contact.estado}</p>
            {contact.telefono && (
              <p className="contact-info__phone">{contact.telefono}</p>
            )}
          </section>

          <div className="contact-info__actions">
            {acciones.map((accion) => (
              <button
                key={accion.id}
                type="button"
                className="contact-info__action"
                onClick={() => handleAccion(accion)}
                title={accion.label}
              >
                <span className="contact-info__action-icon">
                  <ChatIcon>{accion.icon}</ChatIcon>
                </span>
                <span>{accion.label}</span>
              </button>
            ))}
          </div>

          <section className="contact-info__section">
            <h4>Información</h4>

            <div className="contact-info__row">
              <span className="contact-info__row-label">Estado</span>
              <span className="contact-info__row-value">
                {contact.estado}
              </span>
            </div>

            {contact.telefono && (
              <div className="contact-info__row">
                <span className="contact-info__row-label">Teléfono</span>
                <span className="contact-info__row-value">
                  {contact.telefono}
                </span>
              </div>
            )}

            <div className="contact-info__row">
              <span className="contact-info__row-label">Tipo</span>
              <span className="contact-info__row-value">
                {contact.esGrupo ? "Grupo" : "Contacto individual"}
              </span>
            </div>

            <div className="contact-info__row">
              <span className="contact-info__row-label">Mensajes</span>
              <span className="contact-info__row-value">
                {(contact.mensajes || []).length}
              </span>
            </div>
          </section>

          <section className="contact-info__section">
            <h4>Archivos, enlaces y docs</h4>

            <button
              type="button"
              className="contact-info__item"
              onClick={() => setVista("archivos")}
            >
              <span className="contact-info__item-icon">
                <ChatIcon>{vistas.archivos.icono}</ChatIcon>
              </span>
              <span className="contact-info__item-text">
                <strong>Archivos y documentos</strong>
                <small>0 archivos</small>
              </span>
              <ChatIcon>
                <path d="m9 18 6-6-6-6" />
              </ChatIcon>
            </button>

            <button
              type="button"
              className="contact-info__item"
              onClick={() => setVista("enlaces")}
            >
              <span className="contact-info__item-icon">
                <ChatIcon>{vistas.enlaces.icono}</ChatIcon>
              </span>
              <span className="contact-info__item-text">
                <strong>Enlaces</strong>
                <small>0 enlaces</small>
              </span>
              <ChatIcon>
                <path d="m9 18 6-6-6-6" />
              </ChatIcon>
            </button>
          </section>
          </div>
        </div>
      )}

      {aviso && (
        <p className="contact-info__toast" role="status" aria-live="polite">
          {aviso}
        </p>
      )}
    </aside>
  )
}
