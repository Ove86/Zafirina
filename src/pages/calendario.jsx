import { Link } from 'react-router-dom'
import '../styles/calendario.css'
import { useEffect } from "react"
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/footer.jsx'


export default function Calendario() {
  useEffect(()=>{
    document.title = 'La Zafirina | Calendario'
  })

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


  return (
    <>
    <Navbar />
    
    <section className='imagen-calendario'>
        <h1>Nos ejercitamos cada día con el teatro que nos gusta.</h1>
    </section>

    <section className="faq-container">
      <h2>Calendario de nuestras obras</h2>
      <details open>
        <summary>Espectáculos 2023</summary>
          <p style={{fontSize:'0.9em'}}>
            <span style={{fontWeight:'lighter', fontSize:'0.5em'}}>22/01/2023</span><br/>
            <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
          - Teatro Serrano / Segorbe (Castellón)
          </p>
          <p style={{fontSize:'0.9em'}}>
            <span style={{fontWeight:'lighter', fontSize:'0.5em'}}>22/01/2023</span><br/>
            <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Los que comen tierra </span>
          - Teatro Serrano / Segorbe (Castellón)
          </p>
          <p style={{fontSize:'0.9em'}}>
            <span style={{fontWeight:'lighter', fontSize:'0.5em'}}>22/01/2022</span><br/>
            <span style={{fontWeight:'Bold', fontSize:'1.1em'}}> Chucho </span>
          - Teatro Serrano / Segorbe (Castellón)
          </p>
      </details>

      <details>
        <summary>Espectáculos 2022</summary>
        <p><span style={{fontWeight:'lighter', fontSize:'0.5em'}}>22/01/2022</span><br/> <span style={{fontWeight:'Bold'}}>Chucho </span>- Teatro Serrano / Segorbe (Castellón)</p>
      </details>
        
      <details>
        <summary>Espectáculos 2021</summary>
        <p>Another FAQ answer, and it looks like it was also hidden.</p>
      </details>
        
      <details>
        <summary>Espectáculos 2020</summary>
        <p>Another response, and it seems that they are still not giving us any information.</p>
      </details>
        
      <details>
        <summary>Espectáculos 2019</summary>
        <p>It seems that this is already the last answer. Finally we have reached the end!</p>
      </details>  

    </section>

    <div className="cuadroGrande">
          <div className="cuadroAzul">
            <Link to="/contacto" className=''>
              <p>Contacta con nosotros</p>
              <h3>¿Hablamos?</h3>
            </Link>   
          </div>
          <div className="cuadroBlanco">
            <Link to="/compania" className=''>
              <p>Continua explorando</p>
              <h3>Conócenos</h3>
            </Link>            
          </div>

    </div>

    <Footer />
    </>
  )
}
