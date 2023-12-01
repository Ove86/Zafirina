import Link from 'next/link'
import style from "../styles/compania.module.css"
import Layout from '@/components/layout'

export default function Compania() {

  return (
    <>
      <Layout
        title={'Compañía'}
        description={'Artefacto escénico. Trinchera teatral.'}>

      <div className={style.imagen}>
        <h1>La Compañía</h1>
      </div>

      <section className={style.cuadroGrande}>
        <div className={style.cuadroAzul}>
          <div className={style.descripcion}>
            <p className={style.recuadro}>Nosotros</p>
            <p style={{padding:'3rem', textAlign:'justify'}}>La Zafirina es el refugio teatral que cobija a los autores Mafalda Bellido y Sergio Serrano desde 2016 y que nace con el deseo de estrenar textos de autoría propia. Nuestro trabajo parte de una minuciosa construcción de las historias y los relatos. Historias bellas y vulgares. Relatos cotidianos y poéticos. Textos trágicos y cómicos que suben al escenario buscando la belleza y el juego.</p>
            <p style={{padding:'0rem 3rem', textAlign:'justify'}}>Al fin y al cabo, el teatro no es más que eso, jugar, jugar con la palabra, jugar a vivir. Vivir y jugar.</p>
          </div>  
        </div>
        <div className={style.cuadroImagen}></div>
      </section>

      <section className={style.lista3}>
        <div className={style.card}>
          <h1>Escribimos</h1>
          <p>Especializados en dramaturgia contemporánea hemos recibido numerosos reconocimientos como Finalista Premios Max, Premio de Teatro Internacional Ricardo López Aranda, Premio Mejor Texto de les Arts Escèniques Valencianes, Ganadores Torneo de Dramaturgia Valenciana, Premio Teatro Autor Exprés SGAE, Premio Crítica Literaria Valenciana o Premio Lorena Palau, entre muchos otros. Hemos participado en laboratorios de dramaturgia como el Laboratorio teatral de la Fundación Sgae, el laboratorio de dramaturgia “En blanco” Sala Cuarta Pared, la Beca de dramaturgia Sala Ultramar, el Laboratorio Ínsula Dramataria del IVC o el XI Programa de Desarrollo de Dramaturgias Actuales del INAEM, entre otros.</p>
        </div>
        <div className={style.card}>
          <h1>Producimos</h1>
          <p>Con la intención de que las palabras retumben en los oídos de los espectadores, desde el año 2016 hemos realizado producciones, coproducciones, encargos y colaboraciones; piezas cortas y largas, espectáculos grandes y pequeños, para espacios convencionales y no convencionales. Puedes ver <Link href="/espectaculos" style={{color: "var(--azul)"}}>aquí</Link> nuestros espectáculos.</p>
        </div>
        <div className={style.card}>
          <h1>Giramos</h1>
          <p>Queremos llevar nuestro teatro a todo tipo de espacios y llegar a los máximos sitios posibles, tenemos espectáculos para sala y teatro de diferentes formatos, pero también espectáculos para espacios no convencionales como bibliotecas o salas de exposiciones. Hemos actuado por parte de todo el territorio nacional. Una vez, incluso, actuamos en un campo de fútbol. Mira nuestro <Link href="/calendario" style={{color: "var(--azul)"}}>calendario</Link>.</p>
        </div>
      </section>
      <section className={style.conocenos}>
        <div className={style.texto}>
          <p className={style.recuadro}>Conócenos mejor</p>
          <h3>Este es nuestro equipo</h3>
        </div>
        <div className={style.personas}>
          <Link href="/compania/mafalda-bellido">
            <img src='/img/compania/mafalda.webp'alt='Mafalda Bellido' />
            <p className={style.recuadro} style={{textAlign: 'center', margin: 'auto'}}>Mafalda Bellido</p>
          </Link>
          <Link href="compania/sergio-serrano" className=''>
            <img src='/img/compania/sergio.webp' alt='Sergio Serrano' />
            <p className={style.recuadro} style={{textAlign: 'center', margin: 'auto'}}>Sergio Serrano</p>
          </Link>
        </div>
      </section>
          


      
        </Layout>
    </>
  )
}
