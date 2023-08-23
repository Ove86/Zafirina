import style from "@/styles/obra.module.css"
import Layout from "@/components/layout"
import ImageSlider from '../../components/ImageSlider'

export default function Chucho() {

  const slides = [
    {url: '/img/espectaculos/chucho/Chucho1.webp', title:'chucho1'},
    {url: '/img/espectaculos/chucho/chucho2.webp', title:'chucho2'},
    {url: '/img/espectaculos/chucho/chucho3.webp', title:'chucho3'},
    {url: '/img/espectaculos/chucho/chucho4.webp', title:'chucho4'},
    {url: '/img/espectaculos/chucho/chucho5.webp', title:'chucho5'},
    {url: '/img/espectaculos/chucho/chucho6.webp', title:'chucho6'},
    {url: '/img/espectaculos/chucho/chucho7.webp', title:'chucho7'},
    {url: '/img/espectaculos/chucho/chucho8.webp', title:'chucho8'}
  ];

  return (
    <>
    <Layout
        title={'Chucho'}
        description={'Obra de teatro Chucho. La Zafirina'}>


    <div className={style.background}>
      <div className={style.imagenMain} style={{backgroundImage:'url(/img/espectaculos/chucho/chucho-main.webp)'}}>
        <h3>CHUCHO</h3>
      </div>
      <div className={style.grid2partes}>
        <div className={style.left}>
          <div className={style.about}>
            <h2>Sobre la obra</h2>
            <p>Toni y Bea conversan de una manera excesiva y exacerbada. Chucho es una comedia de pareja apta para todos los perros. Chucho es una obra recomendable para ver con tu ex… o no. Chucho también es una comedia olímpica. Chucho tiene la edad de un olivo milenario y de un cachorro. Chucho habla del amor en general y en toda su magnitud cósmica. Toni, Bea y Chucho están, ahora mismo… entre la humanidad y la animalidad. </p>
            <p>Son un padre y una madre que discuten la custodia de su hija. Se puede decir que en ese preciso momento asistimos a la parte más fea de la especie humana.</p>
            <br/><p style={{fontStyle:'italic', fontSize:'0.8em'}}>Finalista Premios Max - Mejor autoría revelación. Candidato Premios Max - Mejor espectáculo revelación y mejor actriz protagonista. Ganadora 2º Torneo de Dramaturgia Valenciana. Premio Teatro Autor Exprés Fundación SGAE. Nominada mejor texto Premio de las Artes Escénicas Valencianas. Nominada Premios de la Crítica Valenciana. Traducida al euskera y polaco.</p>
          </div>
          <img src="/img/espectaculos/chucho/premiosMax.jpg" style={{height: 'auto', width: '300px', margin:'0 auto'}}></img>
          <div className={style.criticas}>
            <h2>Críticas</h2>
            <div className={style.flexCritica}>
              <div className={style.critica}>
                <p style={{fontStyle:'italic', color:'#121212'}}>Buen texto y excelente interpretación. Una formula que nunca falla. Eso es Chucho (…) Aunque parezca sencillo, el nivel de interpretación de Bellido y Ballester es exquisito (..) Chucho es una comedia divertida, actual, fresca y honesta, como la compañía La Zafirina. (…) No se la pierdan.</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>Joan Carles Martí</p>
                <p style={{color:'#b0b0b0'}}>Levante EMV</p>
              </div>
              <div className={style.critica}>
                <p style={{fontStyle:'italic', color:'#121212'}}>La interpretación de Mafalda Bellido, siempre potente, roza la perfección (…) Muy bien acompañada por el despliegue de dotes de Jordi Ballester (…) Una de las mejores direcciones valencianas (Xavier Puchades) vista este año. (…) El conjunto es inolvidable y consolida a Bellido como una autora imprescindible. (…) Debe verse y subir a más escenarios.</p>
                <p style={{fontWeight:'bold', color:'#121212', marginTop:'10px'}}>José Vicente Peiró</p>
                <p style={{color:'#b0b0b0'}}>Las Provincias</p>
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
            <iframe className={style.iframe} src="https://www.youtube.com/embed/79pks7tUt3w" title="CHUCHO | Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className={style.containterStyles}>
          <ImageSlider slides={slides} />
        </div>

        <div className={style.secciones}>
            <div className={style.cartel}>
              <img className={style.imgCartel} src="/img/espectaculos/chucho/chucho-cartel.webp" alt="Obra de teatro Chucho" />
            </div>

            <div className={style.fichaArtistica}>
              <h3>Ficha artística</h3>
              <div className={style.descripcion}>
                <p>Dirección: <br/> <span> Xavi Puchades</span></p>
                <div className={style.linea} />
                <p>Texto: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className={style.linea} />
                <p>Intérpretes: <br/><span> Mafalda Bellido Monterde y Jordi Ballester Benito</span></p>
                <div className={style.linea} />
                <p>Diseño de iluminación: <br/><span>Toni Sancho</span></p>
                <div className={style.linea} />
                <p>Espacio Escénico: <br/><span>Damián Gonçalves</span></p>
                <div className={style.linea} />
                <p>Espacio Sonoro: <br/><span>Quique Palomares y Jose Sepúlveda</span></p>
                <div className={style.linea} />
                <p>Vestuario: <br/><span>María Almudever</span></p>
                <div className={style.linea} />
                <p>Fotografía: <br/><span>Jordi Pla</span></p>
                <div className={style.linea} />
                <p>Ayudante de dirección, diseño gráfico y vídeo: <br/><span>Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Cartel: <br/><span>Marta Pina</span></p>
                <div className={style.linea} />
                <p>Construcción de espacio: <br/><span>Toni Sancho y Laura Valero</span></p>
                <div className={style.linea} />
                <p>Prensa: <br/><span>Begoña Donat</span></p>
                <div className={style.linea} />
                <p>Producción: <br/><span>La Zafirina</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    </Layout>
    </>
  )
}
