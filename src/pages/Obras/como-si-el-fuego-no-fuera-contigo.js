import style from "@/styles/obra.module.css"
import Layout from "@/components/layout"
import ImageSlider from '../../components/ImageSlider'

export default function Csefnfc() {
  
  const slides = [
    {url: '/img/espectaculos/csefnfc/csefnfc1.webp', title:'como si el fuego no fuera contigo 1'},
    {url: '/img/espectaculos/csefnfc/csefnfc2.webp', title:'como si el fuego no fuera contigo 2'},
    {url: '/img/espectaculos/csefnfc/csefnfc3.webp', title:'como si el fuego no fuera contigo 3'},
    {url: '/img/espectaculos/csefnfc/csefnfc4.webp', title:'como si el fuego no fuera contigo 4'},
    {url: '/img/espectaculos/csefnfc/csefnfc5.webp', title:'como si el fuego no fuera contigo 5'},
    {url: '/img/espectaculos/csefnfc/csefnfc6.webp', title:'como si el fuego no fuera contigo 6'},
    {url: '/img/espectaculos/csefnfc/csefnfc7.webp', title:'como si el fuego no fuera contigo 7'},
    {url: '/img/espectaculos/csefnfc/csefnfc8.webp', title:'como si el fuego no fuera contigo 8'},
    {url: '/img/espectaculos/csefnfc/csefnfc9.webp', title:'como si el fuego no fuera contigo 9'},
    {url: '/img/espectaculos/csefnfc/csefnfc10.webp', title:'como si el fuego no fuera contigo 10'}
  ];
  
return (
    <>
    <Layout
        title={'Como si el fuego no fuera contigo'}
        description={'Obra de teatro Como si el fuego no fuera contigo. La Zafirina'}>

    <div className={style.background}>
      <div className={style.imagenMain} style={{backgroundImage:'url(/img/espectaculos/csefnfc/csefnfc-main.webp)'}}>
        <h3>Como si el fuego no fuera contigo</h3>
      </div>
      <div className={style.grid2partes}>
        <div className={style.left}>
          <div className={style.about}>
            <h2>Sobre la obra</h2>
            <p>Un incendio forestal vuelve a arrasar la finca familiar veinte años después. Tras el desastre, se reúnen en la finca calcinada el teniente y sus dos hijas, Lídice y Belchi. Todo recuerda al anterior incendio; el olor a tierra quemada, las cenizas, las bombas que explotan...</p>
            <p>Y ya se sabe, un incendio, siempre provoca otros incendios. </p>

            <br/><p style={{fontStyle:'italic', fontSize:'0.8em'}}>Texto ganador de la Beca de Autoría Sala Ultramar, Premio Teatro Autor Exprés, Finalista Premios de la Crítica Valenciana y Mención Especial del Jurado Festival Escènia.</p>
          </div>
          <div className={style.criticas}>
            <h2>Críticas</h2>
            <div className={style.flexCritica}>
              <div className={style.critica}>
                <p style={{fontStyle:'italic', color:'#121212'}}>LLeno de ternura y hondura (...) Un texto magnífico (...) Imprescindible.</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>José Vicente Peiró</p>
                <p style={{color:'#b0b0b0'}}>Las Provincias</p>
              </div>
              <div className={style.critica}>
                <p style={{fontStyle:'italic', color:'#121212'}}>Capaz de aunar la poesía y el drama, lo satírico y lo íntimo, la tragedia y la comedia (...) La interpetración de Mandli una de sus mejores.</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>Inma Garin</p>
                <p style={{color:'#b0b0b0'}}>Cartelera Turia</p>
              </div>
            </div>
          </div>
          
        </div>
        <div className={style.right}>
          <div className={style.fechas}>
            <h2>Fechas de la obra</h2>
              <div className={style.card}>
                <p className={style.site}> Teatro Serrano</p>
                <p className={style.date}> 15 de Abril</p>
              </div>
          </div>
          <div className={style.video}>
            <iframe className={style.iframe} src="https://www.youtube.com/embed/GCiKIaQl744" title="CHUCHO | Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className={style.containterStyles} >
          <ImageSlider slides={slides} />
        </div>

        <div className={style.secciones}>
            <div className={style.cartel}>
              <img className={style.imgCartel} src="/img/espectaculos/csefnfc/csefnfc-cartel.webp" alt="Obra de teatro Chucho" />
            </div>

            <div className={style.fichaArtistica}>
              <h3>Ficha artística</h3>
              <div className={style.descripcion}>
                <p>Dirección: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className={style.linea} />
                <p>Texto: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className={style.linea} />
                <p>Intérpretes: <br/><span> Juan Mandli, Begoña Tena, Amparo Oltra y José Zamit</span></p>
                <div className={style.linea} />
                <p>Diseño de iluminación: <br/><span>Damián Gonçalves</span></p>
                <div className={style.linea} />
                <p>Espacio Escénico: <br/><span>Damián Gonçalves</span></p>
                <div className={style.linea} />
                <p>Espacio Sonoro: <br/><span>Ángel Galán</span></p>
                <div className={style.linea} />
                <p>Canción: <br/><span>Begoña Tena</span></p>
                <div className={style.linea} />
                <p>Producción, fotografía, video y diseño gráfico: <br/><span>Sergio Serrano</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    </Layout>
    </>
  )
}
