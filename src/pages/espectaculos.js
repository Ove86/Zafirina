import Link from 'next/link'
import Layout from '../components/layout'
import style from '../styles/espectaculos.module.css'

export default function Espectaculos() {
  return (
    <>
    <Layout
        title={'Espectáculos'}
        description={'Obras teatrales producidas por La Zafirina'}>

    <div className={style.background}>
    <div className={style.contenedor}>
        <section className={style.cuadroObras}>
          
          <Link className={style.card} href="/Obras/nina-de-nadie">
            <img className={style.foto} src='/img/espectaculos/1ndn.webp'/>
            <p>NIÑA DE NADIE</p>
          </Link>
          
          <Link className={style.card} href="/Obras/cuando-el-tiempo-no-tenga-ya-memoria">
            <img className={style.foto} src='/img/espectaculos/2CETNTYM.webp'/>
            <p>CUANDO EL TIEMPO NO TENGA YA MEMORIA</p>
          </Link>
          
          <Link className={style.card} href="/Obras/los-que-comen-tierra">
            <img className={style.foto} src='/img/espectaculos/3LQCT.webp' />
            <p>LOS QUE COMEN TIERRA</p>
          </Link>

          <Link className={style.card} href="/Obras/chucho">
            <img className={style.foto} src='/img/espectaculos/4CHUCHO.webp'/>
            <p>CHUCHO</p>
          </Link>

          <Link className={style.card} href="/Obras/como-si-el-fuego-no-fuera-contigo">
            <img className={style.foto} src='/img/espectaculos/5CSEFNFC.webp'/>
            <p>COMO SI EL FUEGO NO FUERA CONTIGO</p>
          </Link>

          <Link className={style.card} href="/Obras/yo-mate-a-carmencita-polo">
            <img className={style.foto} src='/img/espectaculos/6YMACP.webp'/>
            <p>YO MATÉ A CARMENCITA POLO</p>
          </Link>

        </section>

        <div className={style.cuadroGrande}>

          <div className={style.cuadroAzul}>
            <Link href="/contacto" >
              <p>Contacta con nosotros</p>
              <h3>¿Hablamos?</h3>
            </Link>   
          </div>
          <div className={style.cuadroBlanco}>
            <Link href="/compania">
              <p>Continua explorando</p>
              <h3>Conócenos</h3>
            </Link>            
          </div>

        </div>

      </div>
    </div>

    </Layout>

    </>
  )
}
