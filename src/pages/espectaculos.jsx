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
          
          <Link className='card' to="/cuando-el-tiempo-no-tenga-ya-memoria">
            <img className="foto" src='src/img/espectaculos/2CETNTYM.webp'/>
            <p>CUANDO EL TIEMPO NO TENGA YA MEMORIA</p>
          </Link>
          
          <Link className='card' to="/los-que-comen-tierra">
            <img className="foto" src='src/img/espectaculos/3LQCT.webp' />
            <p>LOS QUE COMEN TIERRA</p>
          </Link>

          <Link className='card' to="/chucho">
            <img className="foto" src='src/img/espectaculos/4CHUCHO.webp'/>
            <p>CHUCHO</p>
          </Link>

          <Link className='card' to="/como-si-el-fuego-no-fuera-contigo">
            <img className="foto" src='src/img/espectaculos/5CSEFNFC.webp'/>
            <p>COMO SI EL FUEGO NO FUERA CONTIGO</p>
          </Link>

          <Link className='card' to="/yo-mate-a-carmencita-polo">
            <img className="foto" src='src/img/espectaculos/6YMACP.webp'/>
            <p>YO MATÉ A CARMENCITA POLO</p>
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
