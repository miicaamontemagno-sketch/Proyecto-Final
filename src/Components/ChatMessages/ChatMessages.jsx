import { useEffect, useRef } from "react"
import { inicial, normalizar } from "../ChatConversation/chatUtils"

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

export default function ChatMessages({
  contact,
  fotoPropia,
  mensajes = [],
  termino = ""
}) {
  const mensajesRef = useRef(null)

  useEffect(() => {
    const contenedor = mensajesRef.current
    if (contenedor) {
      contenedor.scrollTop = contenedor.scrollHeight
    }
  }, [contact?.id, mensajes.length])

  useEffect(() => {
    if (!termino) return
    const contenedor = mensajesRef.current
    if (contenedor) contenedor.scrollTop = 0
  }, [termino])

  return (
    <div className="chat__messages" ref={mensajesRef}>
      {mensajes.length === 0 ? (
        <p className="chat__messages-empty">
          No se encontraron mensajes en este chat.
        </p>
      ) : (
        mensajes.map((msg, index) => {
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
                      {!contact.esGrupo && contact.foto ? (
                        <img src={contact.foto} alt="" />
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
  )
}
