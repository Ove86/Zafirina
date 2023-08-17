import "/src/styles/obra.css"
import { useEffect} from "react"
import NavbarDos from '../../components/NavbarDos'
import Footer from '/src/components/footer'
import ImageSlider from '../../components/ImageSlider'

export default function Cetntym() {
  useEffect(()=>{
    document.title = 'La Zafirina | Cuando el tiempo no tenga ya memoria - Obra de teatro'
  })

  const slides = [
    {url: 'src/img/espectaculos/cetntym/cetntym1.webp', title:'cuando el tiempo no tenga ya memoria 1'},
    {url: 'src/img/espectaculos/cetntym/cetntym2.webp', title:'cuando el tiempo no tenga ya memoria 2'},
    {url: 'src/img/espectaculos/cetntym/cetntym3.webp', title:'cuando el tiempo no tenga ya memoria 3'},
    {url: 'src/img/espectaculos/cetntym/cetntym4.webp', title:'cuando el tiempo no tenga ya memoria 4'},
    {url: 'src/img/espectaculos/cetntym/cetntym5.webp', title:'cuando el tiempo no tenga ya memoria 5'},
    {url: 'src/img/espectaculos/cetntym/cetntym6.webp', title:'cuando el tiempo no tenga ya memoria 6'}
  ];

  return (
    <>
    <NavbarDos/>
    <div className="background-obra">
      <div className='imagen-obra' style={{backgroundImage:'url(src/img/espectaculos/cetntym/cetntym-main.webp)'}}>
        <h3>Cuando el tiempo no tenga ya memoria</h3>
      </div>
      <div className='grid-2partes'>
        <div className="left-obra">
          <div className='about-obra'>
            <h2>Sobre la obra</h2>
            <p>A través de una correspondencia conocemos la vida y relación de dos mujeres durante el final del verano de 1970.</p>
            <p>Estas cartas se convierten en el refugio de Rosa y Antonia para intentar hacer frente al contexto en el que les ha tocado vivir y las dificultades que tienen para seguir adelante. La literatura, la poesía y la condición de ser mujer se mezclan en esta relación epistolar que trata sobre el proceso de empoderamiento y el cambio vital de sus vidas.</p>
            <p>Años después en la actualidad, estas cartas aparecen en una biblioteca. Virgina, la bibliotecaria las encuentra en un libro y rápidamente llama a Luisa, una amiga periodista con la intención de que las lea.</p>

          </div>
          
        </div>
        <div className="right-obra">
          <div className="fechas-obra">
            <h2>Fechas de la obra</h2>
              <div className='card-obra'>
                <p className='site-obra'>Teresa (Castellón)</p>
                <p className='date-obra' style={{fontStyle: 'italic', marginBottom: '20px'}}>15 de Abril</p>
              </div>
              <div className='card-obra'>
                <p className='site-obra'>Geldo (Castellón)</p>
                <p className='date-obra' style={{fontStyle: 'italic', marginBottom: '20px'}}>18 de Noviembre</p>
              </div>
          </div>
          <div className="video-obra">
            <iframe src="https://www.youtube.com/embed/bbNf1mXwYuI" title="Cuando el tiempo no tenga ya memoria" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className="containterStyles" >
          <ImageSlider slides={slides} />
        </div>

        <div className="secciones-obra">
            <div className="cartel-obra">
              <img className="img-cartel-obra" src="src/img/espectaculos/cetntym/cetntym-cartel.webp" alt="Obra de teatro - Cuando el tiempo no tenga ya memoria" />
            </div>

            <div className="ficha-artistica-obra">
              <h3>Ficha artística</h3>
              <div className='descripcion-obra'>
                <p>Dirección: <br/> <span> Sergio Serrano</span></p>
                <div className='linea' />
                <p>Texto: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className='linea' />
                <p>Intérpretes: <br/><span> Arianne Algarra y Mafalda Bellido</span></p>
                <div className='linea' />
                <p>Producción: <br/><span>María Cortés</span></p>
                <div className='linea' />
                <p>Cartel: <br/><span>Marta Pina</span></p>
                <div className='linea' />
                <p>Iluminación y fotografía: <br/><span>Sergio Serrano</span></p>
                <div className='linea' />
                <p>Video: <br/><span>Marcos Sproston y Sergio Serrano</span></p>
                <div className='linea' />
                <p>Moderación coloquios: <br/><span>Alicia Sellés</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    <Footer />
    </>
  )
}
