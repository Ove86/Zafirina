import "/src/styles/obra.css"
import { useEffect} from "react"
import NavbarDos from '../../components/NavbarDos'
import Footer from '/src/components/footer'
import ImageSlider from '../../components/ImageSlider'

export default function Chucho() {
  useEffect(()=>{
    document.title = 'La Zafirina | Chucho - Obra de teatro'
  })

  const slides = [
    {url: 'src/img/espectaculos/chucho/Chucho1.webp', title:'chucho1'},
    {url: 'src/img/espectaculos/chucho/chucho2.webp', title:'chucho2'},
    {url: 'src/img/espectaculos/chucho/chucho3.webp', title:'chucho3'},
    {url: 'src/img/espectaculos/chucho/chucho4.webp', title:'chucho4'},
    {url: 'src/img/espectaculos/chucho/chucho5.webp', title:'chucho5'},
    {url: 'src/img/espectaculos/chucho/chucho6.webp', title:'chucho6'},
    {url: 'src/img/espectaculos/chucho/chucho7.webp', title:'chucho7'},
    {url: 'src/img/espectaculos/chucho/chucho8.webp', title:'chucho8'}
  ];

  return (
    <>
    <NavbarDos/>
    <div className="background-obra">
      <div className='imagen-obra' style={{backgroundImage:'url(src/img/espectaculos/chucho/chucho-main.webp)'}}>
        <h3>CHUCHO</h3>
      </div>
      <div className='grid-2partes'>
        <div className="left-obra">
          <div className='about-obra'>
            <h2>Sobre la obra</h2>
            <p>Toni y Bea conversan de una manera excesiva y exacerbada. Chucho es una comedia de pareja apta para todos los perros. Chucho es una obra recomendable para ver con tu ex… o no. Chucho también es una comedia olímpica. Chucho tiene la edad de un olivo milenario y de un cachorro. Chucho habla del amor en general y en toda su magnitud cósmica. Toni, Bea y Chucho están, ahora mismo… entre la humanidad y la animalidad. </p>
            <p>Son un padre y una madre que discuten la custodia de su hija. Se puede decir que en ese preciso momento asistimos a la parte más fea de la especie humana.</p>
            <br/><p style={{fontStyle:'italic', fontSize:'0.8em'}}>Finalista Premios Max - Mejor autoría revelación. Candidato Premios Max - Mejor espectáculo revelación y mejor actriz protagonista. Ganadora 2º Torneo de Dramaturgia Valenciana. Premio Teatro Autor Exprés Fundación SGAE. Nominada mejor texto Premio de las Artes Escénicas Valencianas. Nominada Premios de la Crítica Valenciana. Traducida al euskera y polaco.</p>
          </div>
          <img src="src/img/espectaculos/chucho/premiosMax.jpg" style={{height: 'auto', width: '300px', margin:'0 auto'}}></img>
          <div className='criticas-obra'>
            <h2>Críticas</h2>
            <div className='flex-critica'>
              <div className='critica-obra'>
                <p style={{fontStyle:'italic', color:'#121212'}}>Buen texto y excelente interpretación. Una formula que nunca falla. Eso es Chucho (…) Aunque parezca sencillo, el nivel de interpretación de Bellido y Ballester es exquisito (..) Chucho es una comedia divertida, actual, fresca y honesta, como la compañía La Zafirina. (…) No se la pierdan.</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>Joan Carles Martí</p>
                <p style={{color:'#b0b0b0'}}>Levante EMV</p>
              </div>
              <div className='critica-obra'>
                <p style={{fontStyle:'italic', color:'#121212'}}>La interpretación de Mafalda Bellido, siempre potente, roza la perfección (…) Muy bien acompañada por el despliegue de dotes de Jordi Ballester (…) Una de las mejores direcciones valencianas (Xavier Puchades) vista este año. (…) El conjunto es inolvidable y consolida a Bellido como una autora imprescindible. (…) Debe verse y subir a más escenarios.</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>José Vicente Peiró</p>
                <p style={{color:'#b0b0b0'}}>Las Provincias</p>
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
            <iframe src="https://www.youtube.com/embed/79pks7tUt3w" title="CHUCHO | Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className="containterStyles" >
          <ImageSlider slides={slides} />
        </div>

        <div className="secciones-obra">
            <div className="cartel-obra">
              <img className="img-cartel-obra" src="src/img/espectaculos/chucho/chucho-cartel.webp" alt="Obra de teatro Chucho" />
            </div>

            <div className="ficha-artistica-obra">
              <h3>Ficha artística</h3>
              <div className='descripcion-obra'>
                <p>Dirección: <br/> <span> Xavi Puchades</span></p>
                <div className='linea' />
                <p>Texto: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className='linea' />
                <p>Intérpretes: <br/><span> Mafalda Bellido Monterde y Jordi Ballester Benito</span></p>
                <div className='linea' />
                <p>Diseño de iluminación: <br/><span>Toni Sancho</span></p>
                <div className='linea' />
                <p>Espacio Escénico: <br/><span>Damián Gonçalves</span></p>
                <div className='linea' />
                <p>Espacio Sonoro: <br/><span>Quique Palomares y Jose Sepúlveda</span></p>
                <div className='linea' />
                <p>Vestuario: <br/><span>María Almudever</span></p>
                <div className='linea' />
                <p>Fotografía: <br/><span>Jordi Pla</span></p>
                <div className='linea' />
                <p>Ayudante de dirección, diseño gráfico y vídeo: <br/><span>Sergio Serrano</span></p>
                <div className='linea' />
                <p>Cartel: <br/><span>Marta Pina</span></p>
                <div className='linea' />
                <p>Construcción de espacio: <br/><span>Toni Sancho y Laura Valero</span></p>
                <div className='linea' />
                <p>Prensa: <br/><span>Begoña Donat</span></p>
                <div className='linea' />
                <p>Producción: <br/><span>La Zafirina</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    <Footer />
    </>
  )
}
