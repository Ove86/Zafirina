import style from "@/styles/compania.module.css"
import Layout from "@/components/layout"


export default function Sergio() {
   
  return (
    <>
    <Layout
        title={'Sergio Serrano Rovira'}
        description={'La zafirina.'}>

    <div className={style.fondo}>
      <div className={style.dosPartes}>

          <div className={style.izqImg} style={{backgroundImage: 'url(/img/compania/sergio.webp)'}}/>
          <div className={style.derText}>
              <p className={style.recuadro}>Sergio Serrano</p>
              <h3>Dramaturgo. Director. Guionista.</h3>
              <p>Entre teatro y cine ha escrito una veintena de piezas. Algunas de sus obras teatrales son “El cerro de los cuervos”, “El artefacto”, “Las zarzas” o “La mancha”; y en el campo del cine “Nazdrave, amigo!” o el cortometraje “Los perros ladran” considerado por la revista Caimán Cuadernos de Cine como uno de los 20 mejores cortometrajes españoles de 2020. También ha trabajado como guionista en la serie “Després de tu” dirigida por Carles Alberola y Chon González. Actualmente desarrolla su actividad principal en el teatro con las compañías La Zafirina y El Gatopardo desde las que escribe, dirige y/o produce espectáculos como “Los que comen tierra”, “El artefacto” o “Chucho”, entre otros.</p>
              <p>Ha recibido numerosos reconocimientos en el ámbito de la escritura como el Premio internacional de teatro “Ricardo López Aranda”, Premio de la Crítica Valenciana, Premio “Lorena Palau”, Ganador del Torneo de dramaturgia Valenciana, Beca “en blanco” Sala Cuarta Pared, Laboratorio de dramaturgia Ínsula Dramataria Josep Lluis Sirera del Institut Valencià de Cultura, Premio de narrativa breve Max Aub, Primer premio de guion “Quartmetratges”, las nominaciones a mejor director, texto y espectáculo en los Premios de las Artes Escénicas Valencianas o el Programa de Desarrollo de Dramaturgias Actuales del INAEM, entre otros.</p>
          </div>

      </div>
    </div>      

    </Layout>
    </>
  )
}
