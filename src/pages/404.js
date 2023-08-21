import Link from "next/link"

export default function NotFound() {
    return (
      <>
      <div className="Fondo-404">
          <h2>Error 404</h2>
          <h3>Lo sentimos, no hemos encontrado esta página :( </h3>
      </div>
      <div>
      <ul className='links'>
            <li><Link className="" href="/compania">La Compañía </Link></li>
            <li><Link className="" href="/espectaculos"> Espectáculos </Link></li>
            <li><Link className="" href="/novedades"> Novedades </Link></li>
            <li><Link className="" href="/contacto"> Contacto </Link></li>
          </ul>
      </div>
      </>
    )
  }