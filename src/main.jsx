import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import {RouterProvider, createBrowserRouter } from 'react-router-dom'
import Nosotros from './nosotros.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    children:[
      {
        path: '/',
        element: <App />
      },
      {
        path: '/nosotros',
        element: <Nosotros />
      }
    ]
  }
])


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
