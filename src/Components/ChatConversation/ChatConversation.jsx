import { useContext, useEffect, useState } from "react"
import { ContactContext } from "../../Context/ContactContext"
import { AuthContext } from "../../Context/AuthContext"
import ChatHeader from "../ChatHeader/ChatHeader"
import ChatMessages from "../ChatMessages/ChatMessages"
import ChatComposer from "../ChatComposer/ChatComposer"
import { normalizar } from "./chatUtils"
import "../Chat/Chat.css"

export default function ChatConversation({
  contact,
  onOpenInfo,
  searchOpen,
  onOpenSearch,
  onCloseSearch,
  searchTerm,
  onSearchTermChange
}) {
  const { sendMessage, markAsRead } = useContext(ContactContext)
  const { user } = useContext(AuthContext)

  const contact_selected = contact

  const fotoPropia = user?.foto || "/avatars/yo.svg"

  const [aviso, setAviso] = useState("")

  const mensajes = contact_selected?.mensajes || []

  const termino = normalizar((searchTerm || "").trim())
  const mensajesVisibles = termino
    ? mensajes.filter((msg) => normalizar(msg.contenido).includes(termino))
    : mensajes

  useEffect(() => {
    if (contact_selected?.id) markAsRead(contact_selected.id)
  }, [contact_selected?.id, markAsRead])

  useEffect(() => {
    if (!aviso) return
    const timer = setTimeout(() => setAviso(""), 2500)
    return () => clearTimeout(timer)
  }, [aviso])

  const handleSend = (texto) => {
    if (!contact_selected) return

    sendMessage(contact_selected.id, {
      autor: "YO",
      contenido: texto,
      estado: "ENVIADO",
      fecha: "Ahora"
    })
  }

  return (
    <section className="chat__conversation">
      {contact_selected ? (
        <>
          <ChatHeader
            contact={contact_selected}
            searchOpen={searchOpen}
            onOpenSearch={onOpenSearch}
            onCloseSearch={onCloseSearch}
            searchTerm={searchTerm}
            onSearchTermChange={onSearchTermChange}
            resultCount={mensajesVisibles.length}
            onAviso={setAviso}
            onOpenInfo={onOpenInfo}
          />

          <ChatMessages
            contact={contact_selected}
            fotoPropia={fotoPropia}
            mensajes={mensajesVisibles}
            termino={termino}
            onOpenInfo={onOpenInfo}
          />

          <ChatComposer
            onSend={handleSend}
            onAviso={setAviso}
          />
        </>
      ) : (
        <div className="chat__placeholder">
          <h2>WhatsApp Web</h2>
          <p>Seleccioná un contacto de la lista para abrir el chat.</p>
        </div>
      )}

      {aviso && (
        <p className="chat__toast" role="status" aria-live="polite">
          {aviso}
        </p>
      )}
    </section>
  )
}
