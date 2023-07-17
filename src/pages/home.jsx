import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import '../styles/home.css'

function Home() {

  return (
    <>
    <Navbar/>
      <div className="container">
        <div className="section">
          <div className="letrero">
            <div className="titulo animate__animated animate__backInDown">
              <h1>Los que comen tierra</h1>
              <h3 className='frase'>"La voz de los muertos de nuestra historia reciente"</h3>
            </div>
            <Link to="/los-que-comen-tierra">
              <button className='boton'>Ver espectáculo</button>
            </Link>            
          </div>
        </div>
        <div className="section">
        <div className="letrero">
            <div className="titulo">
              <h1>Cuando el tiempo no tenga ya memoria</h1>
              <h3 className='frase'>"La condición de ser mujer y la literatura a través de la correspondencia de dos mujeres anónimas."</h3>
            </div>
            <Link to="/cuando-el-tiempo-no-tenga-ya-memoria">
              <button className='boton'>Ver espectáculo</button>
            </Link>            
          </div>
        </div>
        <div className="section">
        <div className="letrero">
            <div className="titulo">
              <h1>Chucho</h1>
              <h3 className='frase'>"El amor y el desamor en toda su magnitud cósmica"</h3>
            </div>
            <Link to="/chucho">
              <button className='boton'>Ver espectáculo</button>
            </Link>            
          </div>
        </div>
      </div>
     </>
  )
}

export default Home