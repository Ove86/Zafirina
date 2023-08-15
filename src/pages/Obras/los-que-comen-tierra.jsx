import "/src/styles/obra.css"
import { useEffect} from "react"
import NavbarDos from '../../components/NavbarDos'
import Footer from '/src/components/footer'
import ImageSlider from '../../components/ImageSlider'

export default function Lqct() {
  useEffect(()=>{
    document.title = 'La Zafirina | Los que comen tierra - Obra de teatro'
  })

  const slides = [
    {url: 'src/img/espectaculos/lqct/lqct1.webp', title:'Los que comen tierra 1'},
    {url: 'src/img/espectaculos/lqct/lqct2.webp', title:'Los que comen tierra 2'},
    {url: 'src/img/espectaculos/lqct/lqct3.webp', title:'Los que comen tierra 3'},
    {url: 'src/img/espectaculos/lqct/lqct4.webp', title:'Los que comen tierra 4'},
    {url: 'src/img/espectaculos/lqct/lqct5.webp', title:'Los que comen tierra 5'},
    {url: 'src/img/espectaculos/lqct/lqct6.webp', title:'Los que comen tierra 6'},
    {url: 'src/img/espectaculos/lqct/lqct7.webp', title:'Los que comen tierra 7'},
    {url: 'src/img/espectaculos/lqct/lqct8.webp', title:'Los que comen tierra 8'},
    {url: 'src/img/espectaculos/lqct/lqct9.webp', title:'Los que comen tierra 9'}
  ];

  return (
    <>
    <NavbarDos/>
    <div className="background-obra">
      <div className='imagen-obra' style={{backgroundImage:'url(src/img/espectaculos/lqct/lqct-main.webp)'}}>
        <h3>Los que comen tierra</h3>
      </div>
      <div className='grid-2partes'>
        <div className="left-obra">
          <div className='about-obra'>
            <h2>Sobre la obra</h2>
            <p>Tres momentos de espera.</p>
            <p>La espera para descansar.</p>
            <p>La espera para conseguir los restos de un familiar.</p>
            <p>La espera para ser ejecutado.</p>
            <p>Los que comen tierra aúna tres puntos de vista de un mismo hecho en un mismo lugar, una fosa común.</p>
            <br/><p style={{fontStyle:'italic', fontSize:'0.8em'}}>Texto escrito en el laboratorio de dramaturgia Ínsula Dramataria "Josep Lluís Sirera" del IVC. Texto traducido al inglés (Traductor: William Gregory)</p>

          </div>
          
        </div>
        <div className="right-obra">
          <div className="fechas-obra">
            <h2>Fechas de la obra</h2>
              <div className='card-obra'>
                <p className='site-obra'>La Beneficiencia - Valencia</p>
                <p className='date-obra' style={{fontStyle: 'italic', marginBottom: '20px'}}>26 de Noviembre</p>
              </div>
              <div className='card-obra'>
                <p className='site-obra'>La Beneficiencia - Valencia</p>
                <p className='date-obra' style={{fontStyle: 'italic', marginBottom: '20px'}}>27 de Noviembre</p>
              </div>
          </div>
          <div className="video-obra">
            <iframe src="https://www.youtube.com/embed/oYeW9O9a27o" title="Los que comen tierra" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className="containterStyles" >
          <ImageSlider slides={slides} />
        </div>

        <div className="secciones-obra">
            <div className="cartel-obra">
              <img className="img-cartel-obra" src="src/img/espectaculos/lqct/lqct-cartel.webp" alt="Obra de teatro - Los que comen tierra" />
            </div>

            <div className="ficha-artistica-obra">
              <h3>Ficha artística</h3>
              <div className='descripcion-obra'>
                <p>Dirección: <br/> <span> Sergio Serrano</span></p>
                <div className='linea' />
                <p>Ayudante de Dirección <br/> <span> Marcos Sproston</span></p>
                <div className='linea' />
                <p>Texto: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className='linea' />
                <p>Iluminación: <br/> <span> Ximo Olcina</span></p>
                <div className='linea' />
                <p>Espacio Sonoro: <br/> <span> David Alarcón</span></p>
                <div className='linea' />
                <p>Vestuario y caracterización: <br/> <span> Josán Carbonell</span></p>
                <div className='linea' />
                <p>Composición musical: <br/> <span> Begoña Tena</span></p>
                <div className='linea' />
                <p>Canción nana: <br/> <span> Lola López</span></p>
                <div className='linea' />
                <p>Fotografía, cartel y diseño gráfico: <br/> <span> Sergio Serrano</span></p>
                <div className='linea' />
                <p>Prensa: <br/> <span> Begoña Donat</span></p>
                <div className='linea' />
                <p>Intérpretes: <br/><span> Mafalda Bellido, Lola López, Ernesto Pastor, Begoña Tena y Jorge Valle</span></p>
                <div className='linea' />
                <p>Producción: <br/><span>La Zafirina y La Rambleta</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    <Footer />
    </>
  )
}
