import { Link } from 'react-router-dom'
import '../styles/espectaculos.css'
import { useEffect} from "react"
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/footer.jsx'

export default function Espectaculos() {
  useEffect(()=>{
    document.title = 'La Zafirina | Espectáculos'
  })
  return (
    <>
    <Navbar />

    <div className='contenedor'>
        <section className="cuadro-obras">
          
          <Link className='card' to="#">
            <img className="foto" src='src/img/espectaculos/barbados.jpg'/>
            <p>BARBADOS EN 2022</p>
          </Link>
          
          <Link className='card' to="#">
            <img className="foto" src='src/img/espectaculos/cuerpo.jpg' />
            <p>CUERPO DE BAILE</p>
          </Link>

          <Link className='card' to="#">
            <img className="foto" src='src/img/espectaculos/farsantes.jpg'/>
            <p>LOS FARSANTES</p>
          </Link>

          <Link className='card' to="#">
            <img className="foto" src='src/img/espectaculos/finlandia.jpg'/>
            <p>FINLANDIA</p>
          </Link>

          <Link className='card' to="#">
            <img className="foto" src='src/img/espectaculos/mal.jpg'/>
            <p>EL MAL DE LA MONTAÑA</p>
          </Link>

        </section>

        <div className="cuadroGrande">

          <div className="cuadroAzul">
            <Link to="/contacto" className=''>
              <p>Contacta con nosotros</p>
              <h3>¿Hablamos?</h3>
            </Link>   
          </div>
          <div className="cuadroBlanco">
            <Link to="/compania" className=''>
              <p>Continua explorando</p>
              <h3>Conócenos</h3>
            </Link>            
          </div>

        </div>

      </div>

    <Footer />

    </>
  )
}
