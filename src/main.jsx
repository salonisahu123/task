import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router'
import AppRouters from './router/AppRouters.jsx'


createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <AppRouters />
    </BrowserRouter>

)
