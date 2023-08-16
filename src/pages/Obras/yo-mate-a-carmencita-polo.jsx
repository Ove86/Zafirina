import "/src/styles/obra.css"
import { useEffect} from "react"
import NavbarDos from '../../components/NavbarDos'
import Footer from '/src/components/footer'
import ImageSlider from '../../components/ImageSlider'

export default function Ymacp() {
  useEffect(()=>{
    document.title = 'La Zafirina | Yo maté a Carmencita Polo - Obra de teatro'
  })

  const slides = [
    {url: 'src/img/espectaculos/ymacp/ymacp1.webp', title:'Yo maté a Carmencita Polo 1'},
    {url: 'src/img/espectaculos/ymacp/ymacp2.webp', title:'Yo maté a Carmencita Polo 2'},
    {url: 'src/img/espectaculos/ymacp/ymacp3.webp', title:'Yo maté a Carmencita Polo 3'},
    {url: 'src/img/espectaculos/ymacp/ymacp4.webp', title:'Yo maté a Carmencita Polo 4'},
    {url: 'src/img/espectaculos/ymacp/ymacp5.webp', title:'Yo maté a Carmencita Polo 5'}
  ];

  return (
    <>
    <NavbarDos/>
    <div className="background-obra">
      <div className='imagen-obra' style={{backgroundImage:'url(src/img/espectaculos/ymacp/ymacp-main.webp)'}}>
        <h3>Yo maté a Carmencita Polo</h3>
      </div>
      <div className='grid-2partes'>
        <div className="left-obra">
          <div className='about-obra'>
            <h2>Sobre la obra</h2>
            <p>Teresa, una anarquista, idealista y soñadora que trabaja en la joyería Restrepo, tiene un plan. Acabar con Carmen Polo, la Collares.</p> 
            <p>Entre tazas de café, radios que no cesan de sonar, collares de perlas y relojes en hora, la protagonista prepara el magnicidio.</p> 
            <p>Toc, toc, suena la puerta. La invitada ya está fuera y los sueños de Teresita de acabar con el fascismo en el mundo, cada vez más cerca.</p>
 


          </div>
          
        </div>
        <div className="right-obra">
          <div className="video-obra">
            <iframe src="https://www.youtube.com/embed/5WHL7kOMuS4" title="Yo maté a Carmencita Polo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className="containterStyles" >
          <ImageSlider slides={slides} />
        </div>

        <div className="secciones-obra">
            <div className="cartel-obra">
              <img className="img-cartel-obra" src="src/img/espectaculos/ymacp/ymacp-cartel.webp" alt="Obra de teatro - Yo maté a Carmencita Polo" />
            </div>

            <div className="ficha-artistica-obra">
              <h3>Ficha artística</h3>
              <div className='descripcion-obra'>
                <p>Dirección: <br/> <span> Lola López</span></p>
                <div className='linea' />
                <p>Interpretación: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className='linea' />
                <p>Texto: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className='linea' />
                <p>Iluminación: <br/> <span> Damian Gonçalves</span></p>
                <div className='linea' />
                <p>Espacio escénico: <br/> <span> Damian Gonçalves</span></p>
                <div className='linea' />
                <p>Vestuario: <br/> <span> Mª Dolores Monterde</span></p>
                <div className='linea' />
                <p>Cartel: <br/> <span> Marta Pina</span></p>
                <div className='linea' />
                <p>Fotografía: <br/> <span> Lore Land</span></p>
                <div className='linea' />
                <p>Producción, video y diseño gráfico: <br/><span>Sergio Serrano</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    <Footer />
    </>
  )
}
