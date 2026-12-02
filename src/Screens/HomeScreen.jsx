import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import NavRail from "../Components/NavRail/NavRail";
import Sidebar from "../Components/Sidebar/Sidebar";
import whatsappLogo from "../assets/whatsapp-logo.svg";
import "./HomeScreen.css";

export default function HomeScreen() {
    const { user } = useContext(AuthContext)

    return (
        <div className="home">
            <NavRail/>
            <Sidebar/>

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
        </div>
    )}
