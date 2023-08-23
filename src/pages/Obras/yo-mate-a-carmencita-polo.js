import style from "@/styles/obra.module.css"
import Layout from "@/components/layout"
import ImageSlider from '../../components/ImageSlider'


export default function Ymacp() {

  const slides = [
    {url: '/img/espectaculos/ymacp/ymacp1.webp', title:'Yo maté a Carmencita Polo 1'},
    {url: '/img/espectaculos/ymacp/ymacp2.webp', title:'Yo maté a Carmencita Polo 2'},
    {url: '/img/espectaculos/ymacp/ymacp3.webp', title:'Yo maté a Carmencita Polo 3'},
    {url: '/img/espectaculos/ymacp/ymacp4.webp', title:'Yo maté a Carmencita Polo 4'},
    {url: '/img/espectaculos/ymacp/ymacp5.webp', title:'Yo maté a Carmencita Polo 5'}
  ];

  return (
    <>
    <Layout
        title={'Yo maté a Carmencita Polo'}
        description={'Obra de teatro Yo maté a Carmencita Polo. La zafirina.'}>

    <div className={style.background}>
      <div className={style.imagenMain} style={{backgroundImage:'url(/img/espectaculos/ymacp/ymacp-main.webp)'}}>
        <h3>Yo maté a Carmencita Polo</h3>
      </div>
      <div className={style.grid2partes}>
        <div className={style.left}>
          <div className={style.about}>
            <h2>Sobre la obra</h2>
            <p>Teresa, una anarquista, idealista y soñadora que trabaja en la joyería Restrepo, tiene un plan. Acabar con Carmen Polo, la Collares.</p> 
            <p>Entre tazas de café, radios que no cesan de sonar, collares de perlas y relojes en hora, la protagonista prepara el magnicidio.</p> 
            <p>Toc, toc, suena la puerta. La invitada ya está fuera y los sueños de Teresita de acabar con el fascismo en el mundo, cada vez más cerca.</p>
 


          </div>
          
        </div>
        <div className={style.right}>
          <div className={style.video}>
            <iframe className={style.iframe} src="https://www.youtube.com/embed/5WHL7kOMuS4" title="Yo maté a Carmencita Polo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>         
        </div>

      </div>

        <div className= {style.containterStyles} >
          <ImageSlider slides={slides} />
        </div>

        <div className= {style.secciones}>
            <div className={style.cartel}>
              <img className={style.imgCartel} src="/img/espectaculos/ymacp/ymacp-cartel.webp" alt="Obra de teatro - Yo maté a Carmencita Polo" />
            </div>

            <div className={style.fichaArtistica}>
              <h3>Ficha artística</h3>
              <div className={style.descripcion}>
                <p>Dirección: <br/> <span> Lola López</span></p>
                <div className={style.linea} />
                <p>Interpretación: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className={style.linea} />
                <p>Texto: <br/> <span> Mafalda Bellido Monterde</span></p>
                <div className={style.linea} />
                <p>Iluminación: <br/> <span> Damian Gonçalves</span></p>
                <div className={style.linea} />
                <p>Espacio escénico: <br/> <span> Damian Gonçalves</span></p>
                <div className={style.linea} />
                <p>Vestuario: <br/> <span> Mª Dolores Monterde</span></p>
                <div className={style.linea} />
                <p>Cartel: <br/> <span> Marta Pina</span></p>
                <div className={style.linea} />
                <p>Fotografía: <br/> <span> Lore Land</span></p>
                <div className={style.linea} />
                <p>Producción, video y diseño gráfico: <br/><span>Sergio Serrano</span></p>
              </div>             
            </div>
            
          </div>
    </div>

    </Layout>
    </>
  )
}
