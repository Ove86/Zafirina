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
        <h1>La Compañía</h1>
      </div>

      <section className="cuadroGrande-compania">
        <div className="cuadroAzul-compania">
          <div className="descripcion-compania">
            <p className='recuadro'>Nosotros</p>
            <p style={{padding:'3rem', textAlign:'justify'}}>La Zafirina es el refugio teatral que cobija a los autores Mafalda Bellido y Sergio Serrano desde 2015 y que nace con el deseo de estrenar textos de autoría propia. Nuestro trabajo parte de una minuciosa construcción de las historias y los relatos. Historias bellas y vulgares. Relatos cotidianos y poéticos. Textos trágicos y cómicos que suben al escenario buscando la belleza y el juego.</p>
            <p style={{padding:'0rem 3rem', textAlign:'justify'}}>Al fin y al cabo, el teatro no es más que eso, jugar, jugar con la palabra, jugar a vivir. Vivir y jugar.</p>
          </div>  
        </div>
        <div className="cuadroImagen-compania"></div>
      </section>

      <section className="lista3-compania">
        <div className="card-compania">
          <h1>Escribimos</h1>
          <p>Especializados en la dramaturgia contemporánea hemos recibido numerosos reconocimientos como Finalista Premios Max, Premio de Teatro Internacional Ricardo López Aranda, Torneo de Dramaturgia Valenciana, Teatro Autor Exprés SGAE o Crítica Literaria Valenciana, entre muchos otros. Hemos participado en laboratorios de dramaturgia como el Laboratorio teatral de la Fundación Sgae, el laboratorio de dramaturgia “En blanco” Sala Cuarta Pared, la Beca de dramaturgia Sala Ultramar, el Laboratorio Ínsula Dramataria del IVC o el XI Programa de Desarrollo de Dramaturgias Actuales del INAEM, entre otros.</p>
        </div>
        <div className="card-compania">
          <h1>Producimos</h1>
          <p>Con la intención de que las palabras retumben en los oídos de los espectadores, desde el año 2015 hemos realizado producciones, coproducciones, encargos y colaboraciones; piezas cortas y largas, espectáculos grandes y pequeños, para espacios convencionales y no convencionales. Puedes ver aquí nuestros espectáculos.</p>
        </div>
        <div className="card-compania">
          <h1>Giramos</h1>
          <p>Queremos llevar nuestro teatro a todo tipo de espacios y llegar a los máximos sitios posibles, tenemos espectáculos para sala y teatro de diferentes formatos, pero también espectáculos para espacios no convencionales como bibliotecas o salas de exposiciones. Hemos actuado por parte de todo el territorio nacional. Una vez, incluso, actuamos en un campo de fútbol. Mira nuestro calendario.</p>
        </div>
      </section>
      <section className='conocenos'>
        <div className="texto-conocenos">
          <p className='recuadro-conocenos'>Conócenos mejor</p>
          <h3>Este es nuestro equipo</h3>
        </div>
        <div className="personas">
          <Link to="/mafalda-bellido" className=''>
            <img src='src/img/compania/mafalda.webp'alt='Mafalda Bellido' />
            <p className='recuadro' style={{textAlign: 'center', margin: 'auto'}}>Mafalda Bellido</p>
          </Link>
          <Link to="/sergio-serrano" className=''>
            <img src='src/img/compania/sergio.webp' alt='Sergio Serrano' />
            <p className='recuadro' style={{textAlign: 'center', margin: 'auto'}}>Sergio Serrano</p>
          </Link>
        </div>
      </section>
          


      
        <Footer />
    </>
  )
}
