import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'
import { AuthContext } from '../Context/AuthContext'
import './Auth.css'

const initialForm = {
    email: '',
    password: ''
}

export function LoginScreen() {
    const { login } = useContext(AuthContext)
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState({})
    const navigate = useNavigate()

    const handleChange = (event) => {
        const { name, value } = event.target
        setForm((prevForm) => ({
            ...prevForm,
            [name]: value
        }))
    }

    const validate = () => {
        const nextErrors = {}

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            nextErrors.email = 'Ingresá un email válido.'
        }

        if (form.password.length < 6) {
            nextErrors.password = 'La contraseña debe tener al menos 6 caracteres.'
        }

        return nextErrors
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const validationErrors = validate()
        setErrors(validationErrors)

        if (Object.keys(validationErrors).length > 0) return

        const resultado = login(form.email, form.password)
        if (!resultado.ok) {
            setErrors({ general: resultado.error })
            return
        }

        setForm(initialForm)
        navigate('/home')
    }

    return (
        <div className="auth">
            <Navbar/>

            <main className="auth__main">
                <form className="auth__card" onSubmit={handleSubmit} noValidate>
                    <h1>Iniciar sesión</h1>
                    <p className="auth__subtitle">
                        Ingresá con tu email y contraseña para usar WhatsApp Web.
                    </p>

                    {errors.general && (
                        <p className="auth__alert" role="alert">
                            {errors.general}
                        </p>
                    )}

                    <div className="auth__field">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="juan@ejemplo.com"
                            autoComplete="email"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        {errors.email && (
                            <span className="auth__error" id="email-error" role="alert">
                                {errors.email}
                            </span>
                        )}
                    </div>

                    <div className="auth__field">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Tu contraseña"
                            autoComplete="current-password"
                            aria-invalid={Boolean(errors.password)}
                            aria-describedby={errors.password ? 'password-error' : undefined}
                        />
                        {errors.password && (
                            <span className="auth__error" id="password-error" role="alert">
                                {errors.password}
                            </span>
                        )}
                    </div>

                    <button className="auth__button" type="submit">
                        Ingresar
                    </button>

                    <p className="auth__footer">
                        ¿No tenés cuenta? <Link to="/register">Registrate</Link>
                    </p>
                </form>
            </main>
        </div>
    )
}
