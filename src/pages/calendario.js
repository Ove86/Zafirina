import Link from 'next/link'
import style from '../styles/calendario.module.css'
import { useRef } from 'react';
import Layout from '@/components/layout';


export default function Calendario() {
  
  const useDetail = useRef()

  function details () {
    const closeDetails = document.querySelectorAll('details');
    
    closeDetails.forEach(details => {
      details.addEventListener('toggle', (e) => {
          if (details.open) {
              closeDetails.forEach(details => {
                  if (details != e.target && details.open) {
                      details.open = false;
                  }
              });
            }
          });
        });
  }     
      
      return (
        <>
    <Layout
      title={'Calendario'}
      description={'Fechas de las obras producidas por La Zafirina.'}>

    <div className={style.fondo}>

      <div style={{paddingTop:'8rem'}}>
        <section className={style.faqContainer}>
          <h2>Calendario de nuestras obras</h2>

          <details className={style.details} ref={details} open>
            <summary>Espectáculos 2024</summary>
            <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>24/02/2024</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - Teatro Serrano / Segorbe (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>08/03/2024</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Niña de nadie </span>
              - Forum Metropolitano (Matinal) / A Coruña
            </p>
            <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>08/03/2024</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Niña de nadie </span>
              - Forum Metropolitano - Público general / A Coruña
            </p>
            <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>20/04/2024</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - Altura (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>21/04/2024</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - Vinaroz (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>'02/05/2024</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Teatre Rialto / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>'03/05/2024</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Teatre Rialto / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>'04/05/2024</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Teatre Rialto / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>'05/05/2024</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Teatre Rialto / Valencia
            </p>
          </details>
          
          <details className={style.details}>
            <summary>Espectáculos 2023</summary>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>27/11/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - La Beneficiencia / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>26/11/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - La Beneficiencia / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>18/11/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Geldo (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>17/11/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Navajas (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>08/11/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Niña de nadie </span>
              - Paraninfo Universidad de Alicante. Muestra de teatro español de autores contemporáneos.
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>21/10/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Agost (Alicante)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>08/10/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Teresa (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>24/09/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Niña de nadie -  ESTRENO </span>
              - Russafa Escènica / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>23/09/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Niña de nadie -  ESTRENO </span>
              - Russafa Escènica / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>22/09/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Niña de nadie -  ESTRENO </span>
              - Russafa Escènica / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>16/08/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Geldo (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>14/07/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Segorbe (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>12/05/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Viver (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>22/04/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Rocafort (Valencia)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>21/04/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Serra (Valencia)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>04/03/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Cuando el tiempo no tenga ya memoria </span>
              - Altura (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>12/01/2023</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - Teatre del Raval / Castellón
              </p>
          </details>

          <details className={style.details}>
            <summary>Espectáculos 2022</summary>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>02/10/2022</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - La Rambleta / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>01/10/2022</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - La Rambleta / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>30/09/2022</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - La Rambleta / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>20/01/2022</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Teatre del Raval / Castellón
            </p>

          </details>
            
          <details className={style.details}>
            <summary>Espectáculos 2021</summary>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>15/10/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Algemesí (Valencia)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>16/10/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Almazora (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>24/07/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Teresa (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>23/07/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Castellnovo (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>13/10/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Baeza (Jaen)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>02/05/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - El Puig (Valencia)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>30/03/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Cuarta Pared / Madrid
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>29/03/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Cuarta Pared / Madrid
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>27/03/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Off / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>26/03/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Off / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>25/03/2021</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Off / Valencia
            </p>
          </details>
            
          <details className={style.details}>
            <summary>Espectáculos 2020</summary>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>05/12/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Villarreal (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>29/11/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Vinaroz (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>27/09/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Canet (Valencia)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>08/08/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Altura (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>01/08/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Viver (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>26/01/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Russafa / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>25/01/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Russafa / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>24/01/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Russafa / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>19/01/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Russafa / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>18/01/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Russafa / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>17/01/2020</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Russafa / Valencia
            </p>
          </details>
            
          <details className={style.details}>
            <summary>Espectáculos 2019</summary>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>30/11/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Villafranca del cid (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>19/11/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Teatre del Raval / Castellón
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>17/11/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Oropesa (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>13/10/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - CC. La Vaguada (Madrid)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>12/10/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - CC. Hortaleza (Madrid)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>14/08/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Nules (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>02/08/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Yo maté a Carmencita Polo </span>
              - La Cartuja (Altura, Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>13/04/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Alboraia (Valencia)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>09/03/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Teatre Arniches / Alicante
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>07/03/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Necessite que m'ho digues </span>
              - Sala Ultramar / Valencia
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>10/02/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Teatro Serrano / Segorbe (Castellón)
            </p>
            <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>01/02/2019</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Rocafort (Valencia)
            </p>
          </details>

          <details className={style.details}>
            <summary>Espectáculos 2018</summary>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>15/12/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Necessite que m'ho digues </span>
              - Ravalera (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>14/12/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Necessite que m'ho digues </span>
              - Ravalera (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>13/12/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Necessite que m'ho digues </span>
              - Ravalera (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>18/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>17/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>16/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>15/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>11/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>10/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>09/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>08/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>04/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>03/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>02/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>01/11/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>26/09/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como siel fuego no fuera contigo </span>
              - Soneja (Castellón)
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>23/09/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
              - Lectura dramatizada / Russafa Escénica (Valencia)
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>12/07/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
              - Lectura dramatizada / Sala SGAE
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>12/05/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
              - Bétera (Valencia)
              </p>
              <p style={{fontSize:'0.9em'}}>
              <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>27/04/2018</span><br/>
              <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
              - Villarreal (Castellón)
              </p>
          </details>

          <details className={style.details}>
            <summary>Espectáculos 2017</summary>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>16/12/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Vaguada (Madrid)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>14/12/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - La Nau / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>13/12/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - La Nau / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>10/07/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Foios (Valencia)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>04/06/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Yo maté a Carmencita Polo </span>
                - Puerto de Sagunto (Valencia)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>03/06/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Yo maté a Carmencita Polo </span>
                - Puerto de Sagunto (Valencia)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>21/04/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Rocafort (Valencia)
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>09/04/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>08/04/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>07/04/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>06/04/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>05/03/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Yo maté a Carmencita Polo </span>
                - Festival Polinyà Íntim
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>09/04/2017</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Segorbe (Castellón)
              </p>
          </details>

          <details className={style.details}>
            <summary>Espectáculos 2016</summary>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>22/12/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Yo maté a Carmencita Polo </span>
                - Teatre El Musical / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>30/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Yo maté a Carmencita Polo </span>
                - Festival 2 pasos
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>29/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Yo maté a Carmencita Polo </span>
                - Festival 2 pasos
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>16/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>15/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>14/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>13/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>09/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>08/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>07/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
              <p style={{fontSize:'0.9em'}}>
                <span style={{fontWeight:'lighter', fontSize:'0.6em'}}>06/10/2016</span><br/>
                <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Como si el fuego no fuera contigo </span>
                - Sala Ultramar / Valencia
              </p>
          </details>

        </section>
      </div>

    </div>

    </Layout>
    </>
  )
}
