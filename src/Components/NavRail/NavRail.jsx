import { useContext, useState } from "react"
import { AuthContext } from "../../Context/AuthContext"
import "./NavRail.css"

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

//Secciones de WhatsApp Web, una debajo de la otra
const secciones = [
  {
    id: "chats",
    label: "Chats",
    icon: (
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    )
  },
  {
    id: "estados",
    label: "Estados",
    icon: (
      <>
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
        <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
        <path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" />
        <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
        <path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" />
        <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
        <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
        <path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" />
      </>
    )
  },
  {
    id: "canales",
    label: "Canales",
    icon: (
      <>
        <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
        <path d="M8 6v8" />
      </>
    )
  },
  {
    id: "comunidades",
    label: "Comunidades",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <path d="M16 3.128a4 4 0 0 1 0 7.744" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <circle cx="9" cy="7" r="4" />
      </>
    )
  },
  {
    id: "archivados",
    label: "Archivados",
    icon: (
      <>
        <rect width="20" height="5" x="2" y="3" rx="1" />
        <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
        <path d="M10 12h4" />
      </>
    )
  },
  {
    id: "destacados",
    label: "Mensajes destacados",
    icon: (
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
    )
  }
]

export default function NavRail() {
  const { user, logout } = useContext(AuthContext)
  const [seccionActiva, setSeccionActiva] = useState("chats")

  return (
    <nav className="nav-rail" aria-label="Navegación principal">
      {/* Perfil del usuario */}
      <button
        type="button"
        className="nav-rail__profile"
        title={user ? user.nombre : "Perfil"}
        aria-label={user ? "Perfil de " + user.nombre : "Perfil"}
      >
        {user ? (
          <span>{user.nombre.trim().charAt(0).toUpperCase()}</span>
        ) : (
          <Icon>
            <circle cx="12" cy="8" r="5" />
            <path d="M20 21a8 8 0 0 0-16 0" />
          </Icon>
        )}
      </button>

      {/* Secciones principales */}
      <div className="nav-rail__items">
        {secciones.map((seccion) => {
          const activa = seccionActiva === seccion.id
          return (
            <button
              key={seccion.id}
              type="button"
              className={
                "nav-rail__item" +
                (activa ? " nav-rail__item--active" : "")
              }
              onClick={() => setSeccionActiva(seccion.id)}
              title={seccion.label}
              aria-label={seccion.label}
              aria-pressed={activa}
            >
              <Icon>{seccion.icon}</Icon>
            </button>
          )
        })}
      </div>

      {/* Ajustes y sesión, al fondo de la barra */}
      <div className="nav-rail__bottom">
        <button
          type="button"
          className={
            "nav-rail__item" +
            (seccionActiva === "ajustes" ? " nav-rail__item--active" : "")
          }
          onClick={() => setSeccionActiva("ajustes")}
          title="Ajustes"
          aria-label="Ajustes"
          aria-pressed={seccionActiva === "ajustes"}
        >
          <Icon>
            <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
            <circle cx="12" cy="12" r="3" />
          </Icon>
        </button>

        {user && (
          <button
            type="button"
            className="nav-rail__item"
            onClick={logout}
            title="Cerrar sesión"
            aria-label="Cerrar sesión"
          >
            <Icon>
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            </Icon>
          </button>
        )}
      </div>
    </nav>
  )
}
