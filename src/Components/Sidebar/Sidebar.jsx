import React from 'react'
import ContactList from '../ContactList/ContactList'

export default function Sidebar() {
  return (
    <div ClassName = "lista_de_contactos">
      <aside >
        <h1>Whatsapp Web</h1>
        <ContactList/>
      </aside>

    </div>
  )
}