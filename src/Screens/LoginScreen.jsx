import React, { useContext} from 'react'
import Navbar from '../Components/Navbar/Navbar'

export function LoginScreen() {
    const result = useContext (ContactContext)
    console.log
    return (
        <div>
            <Navbar/>
            <h1>Iniciar sesion</h1>
        </div>
    )
}