import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link } from 'react-router'
import { filtrarContactos } from '../ChatFilters/filtros'

function normalizar(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
}

export default function ContactList({ searchTerm = '', filtro = 'todos' }) {

    const result = useContext(ContactContext)

    const contacts = result.contacts

    if(contacts.length === 0){
        return <span>No hay contactos agregados</span>
    }

    const contactsByFilter = filtrarContactos(contacts, filtro)

    if(contactsByFilter.length === 0){
        return <span>No hay chats en este filtro</span>
    }

    const termino = normalizar(searchTerm.trim())
    const filteredContacts = termino
        ? contactsByFilter.filter((contact) => normalizar(contact.nombre).includes(termino))
        : contactsByFilter

    if(filteredContacts.length === 0){
        return <span>No se encontraron contactos</span>
    }

    const contactListJSX = []

    for(const contact of filteredContacts){
        let ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1].contenido
        contactListJSX.push(
            <Link key={contact.id} to={'/contact/' + contact.id} >
                <h2>{contact.nombre}</h2>
                <p>{ultimo_mensaje}</p>
                <div>{contact.ultima_conexion}</div>
            </Link>
        )
    }
    return (
        <div className="contact-list">
            {contactListJSX}
        </div>
    )
}
