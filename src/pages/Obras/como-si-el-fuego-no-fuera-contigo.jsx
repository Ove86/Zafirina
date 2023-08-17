import "/src/styles/obra.css"
import { useEffect} from "react"
import NavbarDos from '../../components/NavbarDos'
import Footer from '/src/components/footer'
import ImageSlider from '../../components/ImageSlider'


export default function Csefnfc() {

  useEffect(()=>{
    document.title = 'La Zafirina | Como si el fuego no fuera contigo - Obra de teatro'
  })
  
  const slides = [
    {url: 'src/img/espectaculos/csefnfc/csefnfc1.webp', title:'como si el fuego no fuera contigo 1'},
    {url: 'src/img/espectaculos/csefnfc/csefnfc2.webp', title:'como si el fuego no fuera contigo 2'},
    {url: 'src/img/espectaculos/csefnfc/csefnfc3.webp', title:'como si el fuego no fuera contigo 3'},
    {url: 'src/img/espectaculos/csefnfc/csefnfc4.webp', title:'como si el fuego no fuera contigo 4'},
    {url: 'src/img/espectaculos/csefnfc/csefnfc5.webp', title:'como si el fuego no fuera contigo 5'},
    {url: 'src/img/espectaculos/csefnfc/csefnfc6.webp', title:'como si el fuego no fuera contigo 6'},
    {url: 'src/img/espectaculos/csefnfc/csefnfc7.webp', title:'como si el fuego no fuera contigo 7'},
    {url: 'src/img/espectaculos/csefnfc/csefnfc8.webp', title:'como si el fuego no fuera contigo 8'},
    {url: 'src/img/espectaculos/csefnfc/csefnfc9.webp', title:'como si el fuego no fuera contigo 9'},
    {url: 'src/img/espectaculos/csefnfc/csefnfc10.webp', title:'como si el fuego no fuera contigo 10'}
  ];
  
return (
    <>
    <NavbarDos/>
    <div className="background-obra">
      <div className='imagen-obra' style={{backgroundImage:'url(src/img/espectaculos/csefnfc/csefnfc-main.webp)'}}>
        <h3>Como si el fuego no fuera contigo</h3>
      </div>
      <div className='grid-2partes'>
        <div className="left-obra">
          <div className='about-obra'>
            <h2>Sobre la obra</h2>
            <p>Un incendio forestal vuelve a arrasar la finca familiar veinte años después. Tras el desastre, se reúnen en la finca calcinada el teniente y sus dos hijas, Lídice y Belchi. Todo recuerda al anterior incendio; el olor a tierra quemada, las cenizas, las bombas que explotan...</p>
            <p>Y ya se sabe, un incendio, siempre provoca otros incendios. </p>

            <br/><p style={{fontStyle:'italic', fontSize:'0.8em'}}>Texto ganador de la Beca de Autoría Sala Ultramar, Premio Teatro Autor Exprés, Finalista Premios de la Crítica Valenciana y Mención Especial del Jurado Festival Escènia.</p>
          </div>
          <div className='criticas-obra'>
            <h2>Críticas</h2>
            <div className='flex-critica'>
              <div className='critica-obra'>
                <p style={{fontStyle:'italic', color:'#121212'}}>LLeno de ternura y hondura (...) Un texto magnífico (...) Imprescindible.</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>José Vicente Peiró</p>
                <p style={{color:'#b0b0b0'}}>Las Provincias</p>
              </div>
              <div className='critica-obra'>
                <p style={{fontStyle:'italic', color:'#121212'}}>Capaz de aunar la poesía y el drama, lo satírico y lo íntimo, la tragedia y la comedia (...) La interpetración de Mandli una de sus mejores.</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>Inma Garin</p>
                <p style={{color:'#b0b0b0'}}>Cartelera Turia</p>
              </div>
            </div>
          </div>
          
        </div>
        <div className="right-obra">
          <div className="fechas-obra">
            <h2>Fechas de la obra</h2>
              <div className='card-obra'>
                <p className='site-obra'>Teatro Serrano</p>
                <p className='date-obra'>15 de Abril</p>
              </div>
          </div>
          <div className="video-obra">
            <iframe src="https://www.youtube.com/embed/GCiKIaQl744" title="CHUCHO | Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className="containterStyles" >
          <ImageSlider slides={slides} />
        </div>

        <div className="secciones-obra">
            <div className="cartel-obra">
              <img className="img-cartel-obra" src="src/img/espectaculos/csefnfc/csefnfc-cartel.webp" alt="Obra de teatro Chucho" />
            </div>

            <div className="ficha-artistica-obra">
              <h3>Ficha artística</h3>
              <div className='descripcion-obra'>
                <p>Dirección: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className='linea' />
                <p>Texto: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className='linea' />
                <p>Intérpretes: <br/><span> Juan Mandli, Begoña Tena, Amparo Oltra y José Zamit</span></p>
                <div className='linea' />
                <p>Diseño de iluminación: <br/><span>Damián Gonçalves</span></p>
                <div className='linea' />
                <p>Espacio Escénico: <br/><span>Damián Gonçalves</span></p>
                <div className='linea' />
                <p>Espacio Sonoro: <br/><span>Ángel Galán</span></p>
                <div className='linea' />
                <p>Canción: <br/><span>Begoña Tena</span></p>
                <div className='linea' />
                <p>Producción, fotografía, video y diseño gráfico: <br/><span>Sergio Serrano</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    <Footer />
    </>
  )
}
