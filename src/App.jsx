import React from 'react'
import { Navigate, Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen'
import {LoginScreen} from './Screens/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen'
import NotFoundScreen from './Screens/NotFoundScreen'
import './App.css'

export default function App () {
  return (
    <div className = "lista_de_contactos">
      <Routes>
      
      <Route 
        path='/' 
        element={<Navigate to='/register' replace />}
      />
      <Route 
        path='/home' 
        element={<HomeScreen/>}
      />
      <Route 
        path='/login' 
        element={<LoginScreen/>}
      />
      <Route 
        path='/register'
        element={<RegisterScreen/>}
      />

      <Route 
        path='/contact/:contact_id'
        element={<HomeScreen/>}
      />
      
      <Route 
        path='/*'
        element={<NotFoundScreen/>}
      />
      
    </Routes>
    </div>
  )
}