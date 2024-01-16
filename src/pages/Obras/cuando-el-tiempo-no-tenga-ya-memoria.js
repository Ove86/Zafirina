import style from "@/styles/obra.module.css"
import Layout from "@/components/layout"
import ImageSlider from '../../components/ImageSlider'

export default function Cetntym() {

  const slides = [
    {url: '/img/espectaculos/cetntym/cetntym1.webp', title:'cuando el tiempo no tenga ya memoria 1'},
    {url: '/img/espectaculos/cetntym/cetntym2.webp', title:'cuando el tiempo no tenga ya memoria 2'},
    {url: '/img/espectaculos/cetntym/cetntym3.webp', title:'cuando el tiempo no tenga ya memoria 3'},
    {url: '/img/espectaculos/cetntym/cetntym4.webp', title:'cuando el tiempo no tenga ya memoria 4'},
    {url: '/img/espectaculos/cetntym/cetntym5.webp', title:'cuando el tiempo no tenga ya memoria 5'},
    {url: '/img/espectaculos/cetntym/cetntym6.webp', title:'cuando el tiempo no tenga ya memoria 6'},
    {url: '/img/espectaculos/cetntym/cetntym7.webp', title:'cuando el tiempo no tenga ya memoria 7'},
    {url: '/img/espectaculos/cetntym/cetntym8.webp', title:'cuando el tiempo no tenga ya memoria 8'},
    {url: '/img/espectaculos/cetntym/cetntym9.webp', title:'cuando el tiempo no tenga ya memoria 9'}
  ];

  return (
    <>
    <Layout
        title={'Cuando el tiempo no tenga ya memoria'}
        description={'Obra de teatro Cuando el tiempo no tenga ya memoria. La Zafirina'}>

    <div className={style.background}>
      <div className={style.imagenMain} style={{backgroundImage:'url(/img/espectaculos/cetntym/cetntym-main.webp)'}}>
        <h3>Cuando el tiempo no tenga ya memoria</h3>
      </div>
      <div className={style.grid2partes}>
        <div className={style.left}>
          <div className={style.about}>
            <h2>Sobre la obra</h2>
            <p>A través de una correspondencia conocemos la vida y relación de dos mujeres durante el final del verano de 1970.</p>
            <p>Estas cartas se convierten en el refugio de Rosa y Antonia para intentar hacer frente al contexto en el que les ha tocado vivir y las dificultades que tienen para seguir adelante. La literatura, la poesía y la condición de ser mujer se mezclan en esta relación epistolar que trata sobre el proceso de empoderamiento y el cambio vital de sus vidas.</p>
            <p>Años después en la actualidad, estas cartas aparecen en una biblioteca. Virgina, la bibliotecaria, las encuentra en un libro y rápidamente llama a Luisa, una amiga periodista, con la intención de que las lea.</p>
            <br/><p style={{fontStyle:'italic', fontSize:'0.8em'}}>Espectáculo para espacios no convencionales y teatros.</p>
          </div>
          
        </div>
        <div className={style.right}>
          <div className={style.fechas}>
            <h2>Fechas de la obra</h2>
              <div className={style.card}>
                <p className={style.site}>Teatre Rialto / Valencia</p>
                <p className={style.date} style={{fontStyle: 'italic', marginBottom: '20px'}}>2 de Mayo</p>
              </div>
              <div className={style.card}>
                <p className={style.site}>Teatre Rialto / Valencia</p>
                <p className={style.date} style={{fontStyle: 'italic', marginBottom: '20px'}}>3 de Mayo</p>
              </div>
              <div className={style.card}>
                <p className={style.site}>Teatre Rialto / Valencia</p>
                <p className={style.date} style={{fontStyle: 'italic', marginBottom: '20px'}}>4 de Mayo</p>
              </div>
              <div className={style.card}>
                <p className={style.site}>Teatre Rialto / Valencia</p>
                <p className={style.date} style={{fontStyle: 'italic', marginBottom: '20px'}}>5 de Mayo</p>
              </div>
          </div>
          <div className={style.video}>
            <iframe className={style.iframe} src="https://www.youtube.com/embed/bbNf1mXwYuI" title="Cuando el tiempo no tenga ya memoria" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className={style.containterStyles}>
          <ImageSlider slides={slides} />
        </div>

        <div className={style.secciones}>
            <div className={style.cartel}>
              <img className={style.imgCartel} src="/img/espectaculos/cetntym/cetntym-cartel.webp" alt="Obra de teatro - Cuando el tiempo no tenga ya memoria" />
            </div>

            <div className={style.fichaArtistica}>
              <h3>Ficha artística</h3>
              <div className={style.descripcion}>
                <p>Texto: <br/> <span> Mafalda Bellido</span></p>
                <div className={style.linea} />
                <p>Dirección: <br/> <span> Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Interpretación: <br/><span> Arianne Algarra y Mafalda Bellido</span></p>
                <div className={style.linea} />
                <p>Iluminación y espacio escénico: <br/><span>La Zafirina</span></p>
                <div className={style.linea} />
                <p>Música y espacio sonoro: <br/><span>Isabel Latorre</span></p>
                <div className={style.linea} />
                <p>Vestuario: <br/><span>Arianne Algarra</span></p>
                <div className={style.linea} />
                <p>Voz en off: <br/><span>Blanca Martínez</span></p>
                <div className={style.linea} />
                <p>Fotografía: <br/><span>Patricia Vargas</span></p>
                <div className={style.linea} />
                <p>Video: <br/><span>Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Cartel y diseño gráfico: <br/><span>Marta Pina</span></p>
                <div className={style.linea} />
                <p>Prensa: <br/><span>Begoña Donat</span></p>
                <div className={style.linea} />
                <p>Moderación coloquios: <br/><span>Alicia Sellés</span></p>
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
