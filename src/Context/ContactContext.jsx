import { createContext, useCallback, useState } from "react"
import { initialContactState } from "../data/contactData"
import { useParams } from "react-router"

export const ContactContext = createContext()



export function ContactContextProvider(props) {
    console.log("Contexto de contactos general activado")
    const [contacts, setContacts] = useState(initialContactState)


    function getContactById(contact_id){
        for(const contact of contacts){
            if(Number(contact.id) === Number(contact_id)){
                return contact
            }
        }
        return null
    }

    function sendMessage(contact_id, mensaje){
        setContacts((prevContacts) =>
            prevContacts.map((contact) =>
                Number(contact.id) === Number(contact_id)
                    ? {
                        ...contact,
                        ultima_conexion: 'Ahora',
                        mensajes: [...contact.mensajes, mensaje]
                    }
                    : contact
            )
        )
    }

    const markAsRead = useCallback((contact_id) => {
        setContacts((prevContacts) =>
            prevContacts.map((contact) =>
                Number(contact.id) === Number(contact_id) && contact.no_leido
                    ? { ...contact, no_leido: false }
                    : contact
            )
        )
    }, [])

    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        sendMessage: sendMessage,
        markAsRead: markAsRead
    }
    return (
        <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
    )
}