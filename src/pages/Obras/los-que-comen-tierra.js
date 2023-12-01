import style from "@/styles/obra.module.css"
import Layout from "@/components/layout"
import ImageSlider from '../../components/ImageSlider'

export default function Lqct() {

  const slides = [
    {url: '/img/espectaculos/lqct/lqct1.webp', title:'Los que comen tierra 1'},
    {url: '/img/espectaculos/lqct/lqct2.webp', title:'Los que comen tierra 2'},
    {url: '/img/espectaculos/lqct/lqct3.webp', title:'Los que comen tierra 3'},
    {url: '/img/espectaculos/lqct/lqct4.webp', title:'Los que comen tierra 4'},
    {url: '/img/espectaculos/lqct/lqct5.webp', title:'Los que comen tierra 5'},
    {url: '/img/espectaculos/lqct/lqct6.webp', title:'Los que comen tierra 6'},
    {url: '/img/espectaculos/lqct/lqct7.webp', title:'Los que comen tierra 7'},
    {url: '/img/espectaculos/lqct/lqct8.webp', title:'Los que comen tierra 8'},
    {url: '/img/espectaculos/lqct/lqct9.webp', title:'Los que comen tierra 9'}
  ];

  return (
    <>
    <Layout
        title={'Los que comen tierra'}
        description={'Obra de teatro Los que comen tierra. La Zafirina'}>

    <div className={style.background}>
      <div className={style.imagenMain} style={{backgroundImage:'url(/img/espectaculos/lqct/lqct-main.webp)'}}>
        <h3>Los que comen tierra</h3>
      </div>
      <div className={style.grid2partes}>
        <div className={style.left}>
          <div className={style.about}>
            <h2>Sobre la obra</h2>
            <p>Tres momentos de espera.</p>
            <p>La espera para descansar.</p>
            <p>La espera para conseguir los restos de un familiar.</p>
            <p>La espera para ser ejecutado.</p>
            <p>Los que comen tierra aúna tres puntos de vista de un mismo hecho en un mismo lugar, una fosa común.</p>
            <br/><p style={{fontStyle:'italic', fontSize:'0.8em'}}>Mejor Texto | Premios de las artes escénicas valencianas 2023.<br/>
                  Texto escrito en el laboratorio de dramaturgia "Ínsula Dramataria Josep Lluís Sirera" del IVC. <br/>
                  Texto traducido al inglés ayuda de traducción SGAE (Traductor William Gregory)</p>

          </div>
          
        </div>
        <div className={style.right}>
          <div className={style.fechas}>
            <h2>Fechas de la obra</h2>
              <div className={style.card}>
                <p className={style.site}>La Beneficiencia - Valencia</p>
                <p className={style.date} style={{fontStyle: 'italic', marginBottom: '20px'}}>26 de Noviembre</p>
              </div>
              <div className={style.card}>
                <p className={style.site}>La Beneficiencia - Valencia</p>
                <p className={style.date} style={{fontStyle: 'italic', marginBottom: '20px'}}>27 de Noviembre</p>
              </div>
              <div className={style.card}>
                <p className={style.site}>Teatro Serrano - Segorbe (Castellón)</p>
                <p className={style.date} style={{fontStyle: 'italic', marginBottom: '20px'}}>24 de Febrero 2024</p>
              </div>
          </div>
          <div className={style.video}>
            <iframe className={style.iframe} src="https://www.youtube.com/embed/oYeW9O9a27o" title="Los que comen tierra" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className={style.containterStyles} >
          <ImageSlider slides={slides} />
        </div>

        <div className={style.secciones}>
            <div className={style.cartel}>
              <img className={style.imgCartel} src="/img/espectaculos/lqct/lqct-cartel.webp" alt="Obra de teatro - Los que comen tierra" />
            </div>

            <div className={style.fichaArtistica}>
              <h3>Ficha artística</h3>
              <div className={style.descripcion}>
                <p>Texto: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className={style.linea} />
                <p>Dirección: <br/> <span> Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Intérpretes: <br/><span> Mafalda Bellido, Lola López, Ernesto Pastor, Begoña Tena y Jorge Valle</span></p>
                <div className={style.linea} />
                <p>Ayudante de Dirección <br/> <span> Marcos Sproston</span></p>
                <div className={style.linea} />
                <p>Iluminación: <br/> <span> Ximo Olcina</span></p>
                <div className={style.linea} />
                <p>Espacio Sonoro: <br/> <span> David Alarcón</span></p>
                <div className={style.linea} />
                <p>Vestuario y caracterización: <br/> <span> Josán Carbonell</span></p>
                <div className={style.linea} />
                <p>Composición musical: <br/> <span> Begoña Tena</span></p>
                <div className={style.linea} />
                <p>Canción nana: <br/> <span> Lola López</span></p>
                <div className={style.linea} />
                <p>Fotografía, cartel y diseño gráfico: <br/> <span> Sergio Serrano</span></p>
                <div className={style.linea} />
                <p>Prensa: <br/> <span> Begoña Donat</span></p>
                <div className={style.linea} />
                <p>Producción: <br/><span>La Zafirina y La Rambleta</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    </Layout>
    </>
  )
}
