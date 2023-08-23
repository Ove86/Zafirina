import style from "@/styles/compania.module.css"
import Layout from "@/components/layout"


export default function Mafalda() {
   
  return (
    <>
    <Layout
        title={'Mafalda Bellido'}
        description={'Mafalda Bellido: Dramaturga. Actriz. Directora.'}>

      <div className={style.fondo}>
        <div className={style.dosPartes}>

          <div className= {style.izqImg} style={{backgroundImage: 'url(/img/compania/mafalda.webp)'}}/>
          <div className= {style.derText} >
            <p className={style.recuadro}> Mafalda Bellido </p>
            <h3> Dramaturga. Actriz. Directora. </h3>
            <p>Licenciada en interpretación por la Escuela Superior de Arte Dramático de Valencia (ESADV) compagina su trabajo entre la interpretación, la dramaturgia y la dirección. Como autora ha escrito obras como “Chucho”, “Los que comen tierra”, “Les saurines” o “Los que viven aquí”, entre muchas otras. Actualmente desarrolla su actividad principal con la compañía La Zafirina.</p>
            <p>Ha sido finalista a los Premios Max como Mejor autoría revelación por su obra Chucho y candidata a Mejor actriz protagonista, ganadora del Torneo de Dramaturgia Valenciana, Finalista en el Mejor Texto en los Premios del Instituto Valenciano de Cultura y Premio Teatro Autor Exprés de la SGAE. Ha sido tres veces nominada a los Premios de la Crítica Valenciana y dos veces candidata al Premio Max a Mejor autora, también ha escrito textos de autoría colectiva como “Hijos de Verónica” o “Vidas enterradas” y ha participado en laboratorios de creación como el I Laboratorio de dramaturgia Josep Lluís Sirera del IVC o el Laboratorio de Escritura Teatral de la Fundación Sgae. Sus textos han sido editados en Antígona, Fundación Sgae, Llig. Teatre de la Generalitat o Ediciones Invasoras y traducidos a varios idiomas como Euskera, polaco e inglés.</p>
          </div>

        </div>
      </div>

    </Layout>
    </>
  )
}
