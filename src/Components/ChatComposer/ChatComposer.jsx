import { useEffect, useRef, useState } from "react"
import ChatIcon from "../ChatIcon/ChatIcon"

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

export default function ChatComposer({ onSend, onAviso }) {
  const [texto, setTexto] = useState("")
  const [attachAbierto, setAttachAbierto] = useState(false)

  const attachRef = useRef(null)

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

  const handleAttachClick = (item) => {
    setAttachAbierto(false)

    onAviso(item.label + ": próximamente")
  }

  const handleMicClick = () => {
    onAviso("Grabar mensaje de voz: próximamente")
  }

  const handleEmojiClick = () => {
    onAviso("Emojis: próximamente")
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (texto.trim() === "") return

    onSend(texto.trim())
    setTexto("")
    setAttachAbierto(false)
  }

  return (
    <form className="chat__form" onSubmit={handleSubmit}>
      <div className="chat__composer">
        <button
          type="button"
          className="chat__composer-btn"
          onClick={handleEmojiClick}
          aria-label="Emojis"
          title="Emojis"
        >
          <ChatIcon>
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" />
            <line x1="15" y1="9" x2="15.01" y2="9" />
          </ChatIcon>
        </button>

        <div className="chat__attach" ref={attachRef}>
          <button
            type="button"
            className={
              "chat__composer-btn" +
              (attachAbierto ? " chat__composer-btn--active" : "")
            }
            onClick={() => setAttachAbierto((abierto) => !abierto)}
            aria-label="Adjuntar"
            title="Adjuntar"
            aria-haspopup="menu"
            aria-expanded={attachAbierto}
          >
            <ChatIcon>
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </ChatIcon>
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
                  <ChatIcon>{item.icon}</ChatIcon>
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
            <ChatIcon>
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </ChatIcon>
          </button>
        ) : (
          <button
            type="button"
            className="chat__composer-btn"
            onClick={handleMicClick}
            aria-label="Grabar mensaje de voz"
            title="Grabar mensaje de voz"
          >
            <ChatIcon>
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="22" />
            </ChatIcon>
          </button>
        )}
      </div>
    </form>
  )
}
