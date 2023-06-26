import React from 'react'
import '../styles/globals.css'
import ReactDOM from 'react-dom/client'
import Contacto from './contacto'
import Compania from './compania'
import Home from './home'
import Espectaculos from './espectaculos'
import Calendario from './calendario'

import Chucho from './Obras/chucho'

import {RouterProvider, createBrowserRouter } from 'react-router-dom'
import NotFound from './404'

const router = createBrowserRouter([
  {
    path: '/',
    children:[
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/contacto',
        element: <Contacto />
      },
      {
        path: '/compania',
        element: <Compania />
      },
      {
        path: '/espectaculos',
        element: <Espectaculos />
      },
      {
        path: '/calendario',
        element: <Calendario />
      }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
])


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)


