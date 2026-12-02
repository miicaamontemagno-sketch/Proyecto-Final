import React, { useContext } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../../Context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext)

  return (
    <header className="navbar">
      <h2 className="navbar__brand">WhatsApp Web</h2>

      <nav className="navbar__links">
        <Link to="/">Inicio</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Registro</Link>
      </nav>

      <div className="navbar__user">
        {user ? (
          <>
            <span>Hola, {user.nombre}</span>
            <button type="button" onClick={logout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <span className="navbar__guest">Sin sesión</span>
        )}
      </div>
    </header>
  )
}
