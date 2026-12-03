import React, { useContext, useState } from 'react'
import ContactList from '../ContactList/ContactList'
import ChatFilters from '../ChatFilters/ChatFilters'
import { ContactContext } from '../../Context/ContactContext'
import whatsappLogo from '../../assets/whatsapp-logo.svg'
import './Sidebar.css'

export default function Sidebar() {
  const { contacts } = useContext(ContactContext)
  const [searchTerm, setSearchTerm] = useState('')
  const [filtroActivo, setFiltroActivo] = useState('todos')

  return (
    <div className="sidebar">
      <aside >
        <h1>
          <img
            className="sidebar__logo"
            src={whatsappLogo}
            alt="WhatsApp"
            width="30"
            height="30"
          />
          <span>WhatsApp Web</span>
        </h1>

        <div className="sidebar__search">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <input
            type="search"
            className="sidebar__search-input"
            placeholder="Buscar un contacto"
            aria-label="Buscar contacto por nombre"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <ChatFilters
          value={filtroActivo}
          onChange={setFiltroActivo}
          contacts={contacts}
        />

        <ContactList searchTerm={searchTerm} filtro={filtroActivo} />
      </aside>
    </div>
  )
}
