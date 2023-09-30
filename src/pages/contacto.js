import Link from "next/link";
import style from "../styles/contacto.module.css"
import { useState, useRef} from "react"
import ReCAPTCHA from 'react-google-recaptcha';
import Layout from "@/components/layout";
import emailjs from "@emailjs/browser";

export default function Contacto() {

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
        emailjs.sendForm('Zafirina', 'template_edsqvaq', e.target, 'xavyR65USb8tToTxw')
        .then(function(response) {
        console.log('Enviado correctamente', response.status, response.text);
        }, function(error) {
        console.log('Algo ha fallado', error);
        });
        }     
    }

  return (
    <>
      <Layout
        title={'Contacto'}
        description={'Ponte en contacto con nosotros a través del formulario, teléfono o email.'}>

      <div className={style.fondo}>
        <div className={style.formulario}>
          <h2>CONTACTO</h2>
          <p>Cuéntanos tu consulta o proyecto</p>

          {!formValido &&

            <form  className={style.form} onSubmit={enviarEmail}>          
              <label htmlFor="nombre">Nombre y Apellidos:</label>
              <input type="text" id= "nombre" name="nombre" placeholder="Pon tu nombre aquí" required />

              <label htmlFor="email" >Email:</label>
              <input type="email" id="email" name="email" placeholder="Pon tu correo electrónico aquí" required />

              <label htmlFor="phone">Teléfono (opcional):</label>
              <input type="tel" id="phone" name="phone" placeholder="Pon tu teléfono aquí" />

              <label htmlFor="mensaje">Mensaje:</label>
              <textarea id="mensaje" name="mensaje" placeholder="Escribe tu mensaje aquí..." required ></textarea>

              <ReCAPTCHA
                  style={{marginTop: '2rem'}}
                  ref={captcha}
                  sitekey='6LeN2-8SAAAAADde2-8lj_qE16i1mTXr-OxzqztS'
                  onChange={onchange}
              />

              {captchaValido === false && <div className="email">
                <p>Por favor, rellena el captcha</p>
              </div>}

              <button className={style.enviar} type="submit" value="Submit">Enviar</button>
              </form>
              }
            {formValido &&
              <div className={style.email}>
                <p>Email enviado correctamente.</p>
                <Link href="/">Volver</Link>
              </div>
            }            
            </div>
          </div>
          
      </Layout>
    </>
    
  )
}
