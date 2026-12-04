import { createContext, useState } from "react"

export const AuthContext = createContext()

export function AuthContextProvider({ children }) {
    const [user, setUser] = useState(null)

    const [registeredUsers, setRegisteredUsers] = useState([])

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
