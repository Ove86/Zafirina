import style from "@/styles/obra.module.css"
import Layout from "@/components/layout"
import ImageSlider from '../../components/ImageSlider'


export default function NinaDeNadie() {

  const slides = [
    {url: '/img/espectaculos/ndn/ndn1.webp', title:'Niña de nadie 1'},
    {url: '/img/espectaculos/ndn/ndn2.webp', title:'Niña de nadie 2'},
    {url: '/img/espectaculos/ndn/ndn3.webp', title:'Niña de nadie 3'},
    {url: '/img/espectaculos/ndn/ndn4.webp', title:'Niña de nadie 4'},
    {url: '/img/espectaculos/ndn/ndn5.webp', title:'Niña de nadie 5'}
  ];

  return (
    <>
    <Layout
        title={'Niña de nadie'}
        description={'Obra de teatro Niña de nadie. La zafirina.'}>

    <div className={style.background}>
      <div className={style.imagenMain} style={{backgroundImage:'url(/img/espectaculos/ndn/ndn-main.webp)'}}>
        <h3>Niña de nadie</h3>
      </div>
      <div className={style.grid2partes}>
        <div className={style.left}>
          <div className={style.about}>
            <h2>Sobre la obra</h2>
            <p>Spoiler. Estoy a punto de cumplir dieciocho años, va a sonar mi móvil, mi vida se va a ir a la mierda y esto va ser una movida. Una movida muy gorda.</p>
            <p>Tres días en la vida de una adolescente. Tres días que comienzan con una llamada “Tu madre lleva unos días sin venir, me ha parecido extraño, me he acercado a tu casa y…” Un viaje de iniciación en ese momento en que todo está por descubrir y el caparazón por romper.</p>
            <br/><p style={{fontStyle:'italic', fontSize:'0.8em'}}>Un proyecto de La Zafirina, coproducido junto a Russafa Escènica. Festival de Tardor 2023, con el soporte de Escalante Centre Teatral y Ayuntamiento de Segorbe</p>
          </div>
          <div className={style.criticas}>
            <h2>Críticas</h2>
            <div className={style.flexCritica}>
              <div className={style.critica}>
                <p style={{fontStyle:'italic', color:'#121212'}}>“Un texto excelente (...) Una interpretación sobresaliente (...) Hasta dejar inmóvil al espectador (...) Se unen compenetrados los estilos de Bellido y Serrano (...) Dos de los autores más en forma y destacables del teatro valenciano contemporáneo. (...) Un montaje que llena.”</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>José Vicente Peiró</p>
                <p style={{color:'#b0b0b0'}}>LAS PROVINCIAS / RED ESCÉNICA</p>
              </div>
              <div className={style.critica}>
                <p style={{fontStyle:'italic', color:'#121212'}}>"Un viaje impresionante y angustioso, pero también lleno de ternura y amor. (...) Un texto redondo de interés y tensión crecientes (...) Un retrato a través del lenguaje de una juventud marginada que necesita nuestra atención."</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>Inma Garín</p>
                <p style={{color:'#b0b0b0'}}>CARTELERA TURIA</p>
              </div>
            </div>
          </div>
          
        </div>
        <div className={style.right}>
        <div className={style.fechas}>
            <h2>Fechas de la obra</h2>
              <div className={style.card}>
                <p className={style.site}>La Coruña (Matinal) - Forum Metropolitano</p>
                <p className={style.date} style={{fontStyle: 'italic', marginBottom: '20px'}}>8 de Marzo 2024</p>
              </div>
              <div className={style.card}>
                <p className={style.site}>La Coruña - Público general - Forum Metropolitano</p>
                <p className={style.date} style={{fontStyle: 'italic', marginBottom: '20px'}}>8 de Marzo 2024</p>
              </div>
          </div>
          <div className={style.video}>
            <iframe className={style.iframe} src="https://www.youtube.com/embed/eDSpwMcout4" title="Los que comen tierra" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>
      
        </div>

      </div>

        <div className= {style.containterStyles} >
          <ImageSlider slides={slides} />
        </div>

        <div className= {style.secciones}>
            <div className={style.cartel}>
              <img className={style.imgCartel} src="/img/espectaculos/ndn/ndn-cartel.webp" alt="Obra de teatro - Niña de nadie" />
            </div>

            <div className={style.fichaArtistica}>
              <h3>Ficha artística</h3>
              <div className={style.descripcion}>
                <p>Texto: <br/> <span> Mafalda Bellido y Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Dirección: <br/> <span> Mafalda Bellido y Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Intérpretes: <br/> <span> Arianne Algarra</span></p>
                <div className={style.linea} />
                <p>Iluminación: <br/> <span> Ximo Olicina</span></p>
                <div className={style.linea} />
                <p>Vestuario: <br/> <span> Arianne Algarra</span></p>
                <div className={style.linea} />
                <p>Espacio Escénico: <br/> <span> La Zafirina y Los reyes del mambo</span></p>
                <div className={style.linea} />
                <p>Espacio Sonoro: <br/> <span> Jorge Valle y Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Audiovisuales y diseño gráfico: <br/> <span> Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Fotografía: <br/> <span> Patricia Vargas</span></p>
                <div className={style.linea} />
                <p>Video: <br/> <span> Pablo Pérez y Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Producción ejecutiva: <br/><span>María Cortés</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    </Layout>
    </>
  )
}
