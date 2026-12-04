import { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link } from 'react-router'
import { filtrarContactos } from '../ChatFilters/filtros'

//Normaliza el texto para que la busqueda ignore mayusculas y acentos
function normalizar(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
}

//Inicial del nombre para el avatar cuando no hay foto
function inicial(nombre) {
    return (nombre || '?').trim().charAt(0).toUpperCase()
}

//Ultimo mensaje de la conversacion
function ultimoMensaje(contact) {
    const mensajes = contact.mensajes || []
    if (mensajes.length === 0) return 'Sin mensajes'
    return mensajes[mensajes.length - 1].contenido
}

//Cantidad de mensajes sin leer (los que no son propios)
function contarNoLeidos(contact) {
    if (!contact.no_leido) return 0

    if (Number.isFinite(contact.no_leidos) && contact.no_leidos > 0) {
        return contact.no_leidos
    }

    return (contact.mensajes || []).filter(
        (mensaje) => mensaje.autor !== 'YO'
    ).length
}

export default function ContactList({
    searchTerm = '',
    filtro = 'todos',
    selectedContactId = null
}) {

    //Consumimos el estado global de ContactContext
    const result = useContext(ContactContext)

    //Utilizamos especificamente la lista de contactos
    const contacts = result.contacts

    //Si la lista de contactos esta vacia dar x mensaje
    if(contacts.length === 0){
        return <span>No hay contactos agregados</span>
    }

    //Aplicamos primero el filtro elegido (Todos, No leidos, Favoritos, Grupos)
    const contactsByFilter = filtrarContactos(contacts, filtro)

    //Si no hay contactos para ese filtro
    if(contactsByFilter.length === 0){
        return <span>No hay chats en este filtro</span>
    }

    //Despues filtramos por nombre segun lo escrito en el buscador
    const termino = normalizar(searchTerm.trim())
    const filteredContacts = termino
        ? contactsByFilter.filter((contact) => normalizar(contact.nombre).includes(termino))
        : contactsByFilter

    //Si el buscador no encuentra coincidencias
    if(filteredContacts.length === 0){
        return <span>No se encontraron contactos</span>
    }

    //Renderizamos cada contacto con el mismo estilo de la lista del chat
    return (
        <div className="contact-list">
            {filteredContacts.map((contact) => {
                const noLeidos = contarNoLeidos(contact)

                return (
                    <Link
                        key={contact.id}
                        to={'/contact/' + contact.id}
                        className={
                            'contact-list__item' +
                            (contact.id === selectedContactId
                                ? ' contact-list__item--active'
                                : '')
                        }
                    >
                        <span className="contact-list__avatar">
                            {contact.foto ? (
                                <img src={contact.foto} alt="" />
                            ) : (
                                inicial(contact.nombre)
                            )}
                        </span>

                        <span className="contact-list__body">
                            <span className="contact-list__top">
                                <span className="contact-list__name">
                                    {contact.nombre}
                                </span>
                                <span className="contact-list__time">
                                    {contact.ultima_conexion}
                                </span>
                            </span>
                            <span className="contact-list__bottom">
                                <span className="contact-list__last">
                                    {ultimoMensaje(contact)}
                                </span>
                                {noLeidos > 0 && (
                                    <span
                                        className="contact-list__badge"
                                        aria-label={
                                            noLeidos +
                                            (noLeidos === 1
                                                ? ' mensaje sin leer'
                                                : ' mensajes sin leer')
                                        }
                                    >
                                        {noLeidos > 99 ? '99+' : noLeidos}
                                    </span>
                                )}
                            </span>
                        </span>
                    </Link>
                )
            })}
        </div>
    )
}
