import Link from 'next/link.js'
import Layout from '../components/layout'
import styles from "../styles/index.module.css"

function Home() {

  return (
    <>
    <Layout
        title={'Compañía de teatro'}
        description={'Artefacto escénico. Trinchera teatral.'}>

      <div className={styles.container}>
        <div className={styles.section}>
          <div className={styles.letrero}>
            <div className={`${styles.titulo} "animate__animated animate__backInDown"`}>
              <h1>Niña de nadie</h1>
              <h3 className={styles.frase}>"Un viaje de iniciación en ese momento en que todo está por descubrir y el caparazón por romper."</h3>
            </div>
            <Link href="/Obras/nina-de-nadie">
              <button className={styles.boton}>Ver espectáculo</button>
            </Link>            
          </div>
        </div>
        <div className={styles.section}>
          <div className={styles.letrero}>
            <div className={styles.titulo}>
              <h1>Cuando el tiempo no tenga ya memoria</h1>
              <h3 className={styles.frase}>"La condición de ser mujer y la literatura a través de la correspondencia de dos mujeres."</h3>
            </div>
            <Link href="/Obras/cuando-el-tiempo-no-tenga-ya-memoria">
              <button className={styles.boton}>Ver espectáculo</button>
            </Link>            
          </div>
        </div>
        <div className={styles.section}>
          <div className={styles.letrero}>
            <div className={`${styles.titulo} "animate__animated animate__backInDown"`}>
              <h1>Los que comen tierra</h1>
              <h3 className={styles.frase}>"La voz de los muertos de nuestra historia reciente"</h3>
            </div>
            <Link href="/Obras/los-que-comen-tierra">
              <button className={styles.boton}>Ver espectáculo</button>
            </Link>            
          </div>
        </div>
        <div className={styles.section}>
          <div className={styles.letrero}>
            <div className={styles.titulo}>
              <h1>Chucho</h1>
              <h3 className={styles.frase}>"El amor y el desamor en toda su magnitud cósmica"</h3>
            </div>
            <Link href="/Obras/chucho">
              <button className={styles.boton}>Ver espectáculo</button>
            </Link>            
          </div>
        </div>
      </div>
     </Layout>
     </>
  )
}

export default Home