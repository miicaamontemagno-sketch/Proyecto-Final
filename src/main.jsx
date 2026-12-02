import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router'
import { ContactContextProvider } from './Context/ContactContext.jsx'
import { AuthContextProvider } from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContextProvider>
      <ContactContextProvider>
        <App />
      </ContactContextProvider>
    </AuthContextProvider>
    
  </BrowserRouter>
)

/* 
ContactContextProvider tiene un alcance global en toda el App,
tanto en el App como en sus hijos
*/