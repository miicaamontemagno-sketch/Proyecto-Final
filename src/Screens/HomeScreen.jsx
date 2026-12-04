import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { ContactContext } from "../Context/ContactContext";
import NavRail from "../Components/NavRail/NavRail";
import Sidebar from "../Components/Sidebar/Sidebar";
import ChatConversation from "../Components/ChatConversation/ChatConversation";
import ContactInfo from "../Components/ContactInfo/ContactInfo";
import whatsappLogo from "../assets/whatsapp-logo.svg";
import "./HomeScreen.css";

export default function HomeScreen() {
    const { user } = useContext(AuthContext)
    const { contacts } = useContext(ContactContext)
    const { contact_id } = useParams()

    const [infoContactId, setInfoContactId] = useState(null)

    const [busquedaAbierta, setBusquedaAbierta] = useState(false)
    const [busqueda, setBusqueda] = useState("")

    useEffect(() => {
        setBusquedaAbierta(false)
        setBusqueda("")
    }, [contact_id])

    const contactoSeleccionado = contact_id
        ? contacts.find(
            (contact) => String(contact.id) === String(contact_id)
        )
        : null

    const infoAbierta = Boolean(
        contactoSeleccionado &&
        infoContactId === contactoSeleccionado.id
    )

    const cerrarInfo = () => setInfoContactId(null)

    const cerrarBusqueda = () => {
        setBusquedaAbierta(false)
        setBusqueda("")
    }

    const abrirBusquedaDesdeInfo = () => {
        setInfoContactId(null)
        setBusquedaAbierta(true)
    }

    return (
        <div className={"home" + (contactoSeleccionado ? " home--chat-open" : "")}>
            <NavRail/>
            <Sidebar selectedContactId={contactoSeleccionado?.id}/>

            {contactoSeleccionado ? (
                infoAbierta ? (
                    <ContactInfo
                        contact={contactoSeleccionado}
                        onClose={cerrarInfo}
                        onSearch={abrirBusquedaDesdeInfo}
                    />
                ) : (
                    <ChatConversation
                        key={contactoSeleccionado.id}
                        contact={contactoSeleccionado}
                        onOpenInfo={() => setInfoContactId(contactoSeleccionado.id)}
                        searchOpen={busquedaAbierta}
                        onOpenSearch={() => setBusquedaAbierta(true)}
                        onCloseSearch={cerrarBusqueda}
                        searchTerm={busqueda}
                        onSearchTermChange={setBusqueda}
                    />
                )
            ) : (
                <main className="home__panel">
                    <img
                        className="home__panel-logo"
                        src={whatsappLogo}
                        alt=""
                        width="120"
                        height="120"
                    />
                    <h2>WhatsApp Web</h2>
                    <p>
                        Seleccioná un contacto de la lista para empezar a chatear.
                    </p>
                    <p className="home__panel-note">
                        Tus mensajes se sincronizan con tu teléfono.
                    </p>
                    <p className="home__panel-session">
                        {user
                            ? "Sesión iniciada como " + user.nombre
                            : "No hay sesión iniciada"}
                    </p>
                </main>
            )}
        </div>
    )
}
