import { createContext, useEffect, useState } from "react"

//Contexto de autenticacion: usuario logueado y cuentas registradas
export const AuthContext = createContext()

//Clave donde se guardan las cuentas para que no se pierdan al recargar
const STORAGE_KEY = "whatsapp-web-cuentas"

//Cuenta de prueba para poder entrar sin registrarse
const DEMO_USER = {
    id: 1,
    nombre: "Usuario Demo",
    email: "demo@whatsapp.com",
    telefono: "1123456789",
    password: "123456"
}

//Lee las cuentas guardadas y asegura que siempre exista la cuenta demo
function cargarUsuarios() {
    try {
        const guardados = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
        const lista = Array.isArray(guardados) ? guardados : []
        const sinDemo = lista.filter(
            (cuenta) => cuenta && cuenta.email !== DEMO_USER.email
        )

        return [DEMO_USER, ...sinDemo]
    } catch {
        return [DEMO_USER]
    }
}

export function AuthContextProvider({ children }) {
    //Usuario con sesion activa (null si no hay sesion)
    const [user, setUser] = useState(null)

    //Cuentas registradas: se recuperan de localStorage al iniciar
    const [registeredUsers, setRegisteredUsers] = useState(cargarUsuarios)

    //Guarda las cuentas cada vez que se registra una nueva
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(registeredUsers))
        } catch {
            //Si el navegador no permite localStorage, seguimos en memoria
        }
    }, [registeredUsers])

    //Registra una cuenta nueva
    function register({ nombre, email, telefono, password }) {
        const emailNormalizado = email.trim().toLowerCase()

        const existe = registeredUsers.some(
            (cuenta) => cuenta.email === emailNormalizado
        )
        if (existe) {
            return { ok: false, error: "Ya existe una cuenta con ese email." }
        }

        const nuevaCuenta = {
            id: Date.now(),
            nombre: nombre.trim(),
            email: emailNormalizado,
            telefono,
            password
        }
        setRegisteredUsers((prevUsers) => [...prevUsers, nuevaCuenta])

        return { ok: true }
    }

    //Inicia sesion validando email y contraseña contra las cuentas registradas
    function login(email, password) {
        const emailNormalizado = email.trim().toLowerCase()

        const cuenta = registeredUsers.find(
            (cuenta) => cuenta.email === emailNormalizado
        )

        if (!cuenta) {
            return {
                ok: false,
                error: "No existe una cuenta con ese email. Registrate primero."
            }
        }

        if (cuenta.password !== password) {
            return { ok: false, error: "La contraseña es incorrecta." }
        }

        setUser({
            id: cuenta.id,
            nombre: cuenta.nombre,
            email: cuenta.email
        })

        return { ok: true }
    }

    //Cierra la sesion actual
    function logout() {
        setUser(null)
    }

    const providerValues = {
        user,
        register,
        login,
        logout
    }

    return (
        <AuthContext.Provider value={providerValues}>
            {children}
        </AuthContext.Provider>
    )
}
