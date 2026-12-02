import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link } from 'react-router'

//Normaliza el texto para que la busqueda ignore mayusculas y acentos
function normalizar(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
}

export default function ContactList({ searchTerm = '' }) {

    //Consumimos el estado global de ContactContext
    const result = useContext(ContactContext)

    //Utilizamos especificamente la lista de contactos
    const contacts = result.contacts

    //Si la lista de contactos esta vacia dar x mensaje
    if(contacts.length === 0){
        return <span>No hay contactos agregados</span>
    }

    //Filtramos por nombre segun lo escrito en el buscador
    const termino = normalizar(searchTerm.trim())
    const filteredContacts = termino
        ? contacts.filter((contact) => normalizar(contact.nombre).includes(termino))
        : contacts

    //Si el buscador no encuentra coincidencias
    if(filteredContacts.length === 0){
        return <span>No se encontraron contactos</span>
    }

    //Generamos una lista de contactos JSX (tarjetas)
    const contactListJSX = []

    //Por cada contacto vamos llenando la lista de tarjetas
    for(const contact of filteredContacts){
        let ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1].contenido
        contactListJSX.push(
            //Usamos el id del contacto como clave unica de cada tarjeta (React pide esto)
            <Link key={contact.id} to={'/contact/' + contact.id} >
                <h2>{contact.nombre}</h2>
                <p>{ultimo_mensaje}</p>
                <div>{contact.ultima_conexion}</div>
            </Link>
        )
    }
    //Renderizamos
    return (
        <div className="contact-list">
            {contactListJSX}
        </div>
    )
}
