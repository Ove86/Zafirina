import { Link } from 'react-router-dom'
import styles from "../styles/contacto.module.css"
import { useEffect, useState, useRef} from "react"
import ReCAPTCHA from 'react-google-recaptcha';
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/footer.jsx'

export default function Contacto() {
  useEffect(()=>{
    document.title = 'La Zafirina | Contacto'
  })

  const [captchaValido, cambiarCaptchaValido] = useState(null);
    const [formValido, cambiarFormValido] = useState(false);

    const captcha = useRef(null);    
    const onchange = () => {
      if (captcha.current.getValue()){
        console.log('El usuario no es un robot')
      }
    }

    function enviarEmail(e){
      e.preventDefault();
      
      if (captcha.current.getValue()){
        cambiarFormValido(true);
        cambiarCaptchaValido(true);
        enviar();
      }else{
        cambiarFormValido(false);
        cambiarCaptchaValido(false)
      }

        function enviar(){       
        emailjs.sendForm('service_8qvgx1g', 'template_s9flmkf', e.target,'_Avl_iSklEV77WDW6')
        .then(function(response) {
        console.log('Enviado correctamente', response.status, response.text);
        }, function(error) {
        console.log('Algo ha fallado', error);
        });
        }     
    }

  return (
    <>
      <Navbar />
      <div className={styles.mapa}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12251.853858449454!2d-0.4983656!3d39.8526518!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x8c84dbc2c84689ed!2sARC+%3A%3A+Fabrica+de+ropa+de+moto+y+longboard+A+MEDIDA!5e0!3m2!1ses!2ses!4v1551381956115" width="100%" height="420" frameBorder="0" style={{border:'0'}} allowFullScreen></iframe>
          </div>
          <div className={styles.modulo2}>
            <div className={styles.direccion}>
              <h2>Dirección</h2>
              <p className={styles.dias}>ARC</p>
              <p>C/ Altura, 66</p>
              <p>12400 Segorbe (Castellón)</p>
              <a href='tel:+34644401875'>644 401 875</a>
              <h2 className={styles.horario}>Horario</h2>
              <p className={styles.dias}>Lunes a Viernes</p>
              <p>De 8 a 13'30 y de 15 a 18h.</p>
              <p className={styles.dias}>Sábados</p>
              <p>De 10 a 14h. Tardes con cita previa.</p>
            </div>

            <div className={styles.formulario}>
              <h2>Contacto</h2>
              <p>Escríbenos cualquier duda que tengas sobre nuestros productos, horario, reparaciones, etc.</p>

              {!formValido &&
              <form  className={styles.form} onSubmit={enviarEmail}>

                <label htmlFor="nombre" style={{backgroundColor: 'black', color:'white', padding: '1rem 0rem'}}>Nombre y Apellidos:</label>
                <input type="text" id= "nombre" name="nombre" placeholder="Pon tu nombre aquí" style={{backgroundColor: 'white', padding: '1rem 0rem', fontWeight: 'normal'}} required />

                <label htmlFor="email" style={{backgroundColor: 'black', color:'white', padding: '1rem 0rem'}}>Email:</label>
                <input type="email" id="email" name="email" placeholder="Pon tu correo electrónico aquí" style={{backgroundColor: 'white', padding: '1rem 0rem', fontWeight: 'normal'}} required />

                <label htmlFor="phone" style={{backgroundColor: 'black', color:'white', padding: '1rem 0rem'}}>Teléfono (opcional):</label>
                <input type="tel" id="phone" name="phone" placeholder="Pon tu teléfono aquí" style={{backgroundColor: 'white', padding: '1rem 0rem', fontWeight: 'normal'}}/>

                <label htmlFor="mensaje" style={{backgroundColor: 'black', color:'white', padding: '1rem 0rem'}}>Mensaje:</label>
                <textarea id="mensaje" name="mensaje" placeholder="Escribe tu mensaje aquí..." style={{height:'200px',padding: '2rem 0rem', fontWeight:'normal',backgroundColor: 'white'}} required ></textarea>

                <ReCAPTCHA
                  style={{marginTop: '2rem'}}
                  ref={captcha}
                  sitekey='6LeN2-8SAAAAADde2-8lj_qE16i1mTXr-OxzqztS'
                  onChange={onchange}
                />

                {captchaValido === false && <div className={styles.email}>
                  <p>Por favor, rellena el captcha</p>
                </div>}

                <button className={styles.enviar} type="submit" value="Submit">Enviar</button>
              </form>
              }
              {formValido &&
              <div className={styles.email}>
                <p>Email enviado correctamente.</p>
              </div>
              }
            
            </div>
          </div>
      <Footer />
    </>
    
  )
}
