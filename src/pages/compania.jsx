import { Link } from 'react-router-dom'
import '../styles/compania.css'
import { useEffect } from "react"
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/footer.jsx'

export default function Compania() {

    useEffect(()=>{
      document.title = 'La Zafirina | La Compañía'
    })

  return (
    <>
      <Navbar />

      <div className='imagen'>
        <h1>Nos ejercitamos cada día con el teatro que nos gusta.</h1>
      </div>

      <section className="cuadroGrande-compania">
        <div className="cuadroAzul-compania">
          <div className="descripcion-compania">
            <p className='recuadro'>Nuestra fórmula</p>
            <h2>“Si el mundo fuese claro, el arte no existiría” <span>Albert Camus</span></h2>
            <p>Trabajamos desde el compromiso y el respeto por los autores, directores e intérpretes con los que colaboramos y a los que admiramos. Nos gusta afrontar nuevos retos y sentir un poco de vértigo ante cada nuevo desafío. Siempre buscamos nuevas obras y libretos que nos inquieten o conmuevan.</p>
            <p>Ir al teatro es un ejercicio de riesgo, pero un riesgo maravilloso que te hace crecer ante cada nueva experiencia y que supone siempre un nuevo descubrimiento. En Buxman Producciones nos dedicamos a ello.</p>
          </div>  
        </div>
        <div className="cuadroImagen-compania"></div>
      </section>

      <section className="lista3-compania">
        <div className="card-compania">
          <h1>Producimos</h1>
          <p>Buxman Producciones es una productora teatral nacida en el año 2014 de la mano de Jordi Buxó. Nuestros espectáculos han sido presentados en algunos de los teatros y festivales más importantes de España y de Europa. Consulta <span><Link to="/espectaculos">aquí</Link></span>  nuestro catálogo de obras.</p>
        </div>
        <div className="card-compania">
          <h1>Distribuimos</h1>
          <p>Buxman Producciones es una productora teatral nacida en el año 2014 de la mano de Jordi Buxó. Nuestros espectáculos han sido presentados en algunos de los teatros y festivales más importantes de España y de Europa. Consulta aquí nuestro catálogo de obras.</p>
        </div>
        <div className="card-compania">
          <h1>Soñamos</h1>
          <p>Buxman Producciones es una productora teatral nacida en el año 2014 de la mano de Jordi Buxó. Nuestros espectáculos han sido presentados en algunos de los teatros y festivales más importantes de España y de Europa. Consulta aquí nuestro catálogo de obras.</p>
        </div>
      </section>
      <section className='conocenos'>
        <div className="texto-conocenos">
          <p className='recuadro-conocenos'>Conócenos mejor</p>
          <h3>Este es nuestro equipo</h3>
        </div>
        <div className="personas">
          <Link to="#" className=''>
            <img src='src/img/compania/jordi.jpg' height="500px" width="auto" alt='Sergio Serrano' />
          </Link>
          <Link to="#" className=''>
            <img src='src/img/compania/caterina.jpg' height="500px" width="auto" alt='Sergio Serrano' />
          </Link>
        </div>
      </section>
          


      
        <Footer />
    </>
  )
}
