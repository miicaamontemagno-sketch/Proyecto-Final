import React, { useContext, useState } from 'react'
import { Link } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'
import { AuthContext } from '../Context/AuthContext'
import './Auth.css'

//Valores iniciales del formulario
const initialForm = {
    nombre: '',
    email: '',
    telefono: '',
    password: '',
    confirmar: '',
    terminos: false
}

export default function RegisterScreen() {
    const { register } = useContext(AuthContext)
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState({})
    const [success, setSuccess] = useState(false)

    //Actualiza el campo que se esta escribiendo
    const handleChange = (event) => {
        const { name, value, type, checked } = event.target
        setForm((prevForm) => ({
            ...prevForm,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    //Valida todos los campos y devuelve los errores encontrados
    const validate = () => {
        const nextErrors = {}

        if (form.nombre.trim().length < 2) {
            nextErrors.nombre = 'Ingresá tu nombre (mínimo 2 caracteres).'
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            nextErrors.email = 'Ingresá un email válido.'
        }

        const telefono = form.telefono.replace(/[\s-]/g, '')
        if (!/^\d{8,15}$/.test(telefono)) {
            nextErrors.telefono = 'Ingresá un teléfono de 8 a 15 dígitos.'
        }

        if (form.password.length < 6) {
            nextErrors.password = 'La contraseña debe tener al menos 6 caracteres.'
        }

        if (form.confirmar.length === 0) {
            nextErrors.confirmar = 'Repetí la contraseña.'
        } else if (form.confirmar !== form.password) {
            nextErrors.confirmar = 'Las contraseñas no coinciden.'
        }

        if (!form.terminos) {
            nextErrors.terminos = 'Tenés que aceptar los términos y condiciones.'
        }

        return nextErrors
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const validationErrors = validate()
        setErrors(validationErrors)

        if (Object.keys(validationErrors).length > 0) {
            setSuccess(false)
            return
        }

        //Registramos la cuenta en el AuthContext
        const resultado = register(form)
        if (!resultado.ok) {
            setSuccess(false)
            setErrors({ email: resultado.error })
            return
        }

        //Sin backend: confirmamos el registro y limpiamos el formulario
        setSuccess(true)
        setForm(initialForm)
    }

    return (
        <div className="auth">
            <Navbar/>

            <main className="auth__main">
                <form className="auth__card" onSubmit={handleSubmit} noValidate>
                    <h1>Crear cuenta</h1>
                    <p className="auth__subtitle">
                        Completá tus datos para registrarte en WhatsApp Web.
                    </p>

                    {success && (
                        <p className="auth__success" role="status">
                            ¡Registro exitoso! Ya podés iniciar sesión.
                        </p>
                    )}

                    <div className="auth__field">
                        <label htmlFor="nombre">Nombre completo</label>
                        <input
                            id="nombre"
                            name="nombre"
                            type="text"
                            value={form.nombre}
                            onChange={handleChange}
                            placeholder="Juan Pérez"
                            autoComplete="name"
                            aria-invalid={Boolean(errors.nombre)}
                            aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                        />
                        {errors.nombre && (
                            <span className="auth__error" id="nombre-error" role="alert">
                                {errors.nombre}
                            </span>
                        )}
                    </div>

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
                            aria-describedby={
                                errors.email
                                    ? 'register-email-hint email-error'
                                    : 'register-email-hint'
                            }
                        />
                        <span className="auth__hint" id="register-email-hint">
                            El email debe tener el formato nombre@dominio.com.
                        </span>
                        {errors.email && (
                            <span className="auth__error" id="email-error" role="alert">
                                {errors.email}
                            </span>
                        )}
                    </div>

                    <div className="auth__field">
                        <label htmlFor="telefono">Teléfono</label>
                        <input
                            id="telefono"
                            name="telefono"
                            type="tel"
                            value={form.telefono}
                            onChange={handleChange}
                            placeholder="1123456789"
                            autoComplete="tel"
                            aria-invalid={Boolean(errors.telefono)}
                            aria-describedby={errors.telefono ? 'telefono-error' : undefined}
                        />
                        {errors.telefono && (
                            <span className="auth__error" id="telefono-error" role="alert">
                                {errors.telefono}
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
                            placeholder="Mínimo 6 caracteres"
                            autoComplete="new-password"
                            aria-invalid={Boolean(errors.password)}
                            aria-describedby={
                                errors.password
                                    ? 'register-password-hint password-error'
                                    : 'register-password-hint'
                            }
                        />
                        <span className="auth__hint" id="register-password-hint">
                            La contraseña debe tener al menos 6 caracteres.
                        </span>
                        {errors.password && (
                            <span className="auth__error" id="password-error" role="alert">
                                {errors.password}
                            </span>
                        )}
                    </div>

                    <div className="auth__field">
                        <label htmlFor="confirmar">Repetir contraseña</label>
                        <input
                            id="confirmar"
                            name="confirmar"
                            type="password"
                            value={form.confirmar}
                            onChange={handleChange}
                            placeholder="Repetí tu contraseña"
                            autoComplete="new-password"
                            aria-invalid={Boolean(errors.confirmar)}
                            aria-describedby={errors.confirmar ? 'confirmar-error' : undefined}
                        />
                        {errors.confirmar && (
                            <span className="auth__error" id="confirmar-error" role="alert">
                                {errors.confirmar}
                            </span>
                        )}
                    </div>

                    <div className="auth__checkbox">
                        <input
                            id="terminos"
                            name="terminos"
                            type="checkbox"
                            checked={form.terminos}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.terminos)}
                            aria-describedby={errors.terminos ? 'terminos-error' : undefined}
                        />
                        <label htmlFor="terminos">
                            Acepto los términos y condiciones.
                        </label>
                    </div>
                    {errors.terminos && (
                        <span className="auth__error" id="terminos-error" role="alert">
                            {errors.terminos}
                        </span>
                    )}

                    <button className="auth__button" type="submit">
                        Registrarme
                    </button>

                    <p className="auth__footer">
                        ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
                    </p>
                </form>
            </main>
        </div>
    )
}
