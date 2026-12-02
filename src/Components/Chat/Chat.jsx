import { useContext, useEffect, useRef, useState } from "react"
import { Link } from "react-router"
import { ContactContext } from "../../Context/ContactContext"
import { ContactDetailContext } from "../../Context/ContactDetailContext"
import NavRail from "../NavRail/NavRail"
import "./Chat.css"

//Ultimo mensaje de una conversacion (o texto por defecto si no hay)
function ultimoMensaje(contact) {
  const mensajes = contact.mensajes || []
  if (mensajes.length === 0) return "Sin mensajes"
  return mensajes[mensajes.length - 1].contenido
}

//Inicial del nombre para el avatar
function inicial(nombre) {
  return (nombre || "?").trim().charAt(0).toUpperCase()
}

export default function Chat() {
  const { contacts, sendMessage } = useContext(ContactContext)
  const { contact_selected } = useContext(ContactDetailContext)

  const [texto, setTexto] = useState("")
  const mensajesRef = useRef(null)

  const mensajes = contact_selected?.mensajes || []

  //Limpiar el campo al cambiar de contacto
  useEffect(() => {
    setTexto("")
  }, [contact_selected?.id])

  //Bajar el scroll al final cuando se abre una conversacion o llega un mensaje
  useEffect(() => {
    const contenedor = mensajesRef.current
    if (contenedor) {
      contenedor.scrollTop = contenedor.scrollHeight
    }
  }, [contact_selected?.id, mensajes.length])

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

      {/* Lista de contactos con su ultimo mensaje */}
      <aside className="chat__list">
        <header className="chat__list-header">
          <h1>Contactos</h1>
        </header>

        <div className="chat__contacts">
          {contacts.map((contact) => (
            <Link
              key={contact.id}
              to={"/contact/" + contact.id}
              className={
                "chat__contact" +
                (contact_selected?.id === contact.id ? " chat__contact--active" : "")
              }
            >
              <span className="chat__contact-avatar">
                {inicial(contact.nombre)}
              </span>
              <span className="chat__contact-body">
                <span className="chat__contact-top">
                  <span className="chat__contact-name">{contact.nombre}</span>
                  <span className="chat__contact-time">
                    {contact.ultima_conexion}
                  </span>
                </span>
                <span className="chat__contact-last">
                  {ultimoMensaje(contact)}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </aside>

      {/* Conversacion del contacto seleccionado */}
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
