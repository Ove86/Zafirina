import "../styles/404.css"
import { Link } from "react-router-dom"

export default function NotFound() {
    return (
      <>
      <div className="Fondo-404">
          <h2>Error 404</h2>
          <h3>Lo sentimos, no hemos encontrado esta página :( </h3>
      </div>
      <div>
      <ul className='links'>
            <li><Link className="" to="/compania">La Compañía </Link></li>
            <li><Link className="" to="/espectaculos"> Espectáculos </Link></li>
            <li><Link className="" to="/novedades"> Novedades </Link></li>
            <li><Link className="" to="/contacto"> Contacto </Link></li>
          </ul>
      </div>
      </>
    )
  }