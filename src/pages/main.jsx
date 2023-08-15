import React from 'react'
import '../styles/globals.css'
import ReactDOM from 'react-dom/client'
import Contacto from './contacto'
import Compania from './compania'
import Home from './home'
import Espectaculos from './espectaculos'
import Calendario from './calendario'
import NotFound from './404'

import Chucho from './Obras/chucho'
import Csefnfc from './Obras/como-si-el-fuego-no-fuera-contigo'
import Cetntym from './Obras/cuando-el-tiempo-no-tenga-ya-memoria'
import Lqct from './Obras/los-que-comen-tierra'
import Ymacp from './Obras/yo-mate-a-carmencita-polo'

import {RouterProvider, createBrowserRouter } from 'react-router-dom'
import Sergio from './compania/sergio'
import Mafalda from './compania/mafalda'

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
      },
      {
        path: '/chucho',
        element: <Chucho />
      },
      {
        path: '/como-si-el-fuego-no-fuera-contigo',
        element: <Csefnfc />
      },
      {
        path: '/cuando-el-tiempo-no-tenga-ya-memoria',
        element: <Cetntym />
      },
      {
        path: '/los-que-comen-tierra',
        element: <Lqct />
      },
      {
        path: '/yo-mate-a-carmencita-polo',
        element: <Ymacp />
      },
      {
        path: '/sergio-serrano',
        element: <Sergio />
      },
      {
        path: '/mafalda-bellido',
        element: <Mafalda />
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


