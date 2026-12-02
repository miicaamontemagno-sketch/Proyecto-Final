import { createContext, useState } from "react"

//Contexto de autenticacion: usuario logueado y cuentas registradas
export const AuthContext = createContext()

export function AuthContextProvider({ children }) {
    //Usuario con sesion activa (null si no hay sesion)
    const [user, setUser] = useState(null)

    //Cuentas registradas (en memoria, sin backend)
    const [registeredUsers, setRegisteredUsers] = useState([])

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
            (cuenta) =>
                cuenta.email === emailNormalizado && cuenta.password === password
        )
        if (!cuenta) {
            return { ok: false, error: "Email o contraseña incorrectos." }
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
