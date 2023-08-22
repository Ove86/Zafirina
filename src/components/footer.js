import Link from 'next/link'
import Image from 'next/image'
import style from "../styles/footer.module.css"

export default function Footer() {
  return (
    <div className={style.container}>
      <div className={style.seccion1}>
        <Link className={style.logo} href="/"> 
            <Image src='/img/logoBlack.png' height="33" width="117" alt="Logo La Zafirina"/>
        </Link>        
      <div className={style.RSociales}>
        <Link href="https://www.youtube.com/@lazafirina3623" target="blank"> 
          <i className="fa-brands fa-youtube fa-xl" ></i>
        </Link>
        <Link href="https://www.instagram.com/la_zafirina/" target="blank"> 
          <i className="fa-brands fa-instagram fa-xl"></i>
        </Link>
        <Link href="https://www.facebook.com/lazafirina" target="blank">
          <i className="fa-brands fa-facebook fa-xl"></i>
        </Link>
        <Link href="https://twitter.com/Lazafirina" target="blank">
          <i className="fa-brands fa-twitter fa-xl"></i>
         </Link>
      </div>
      </div>

      <div className={style.seccion2}>
        <h3>Contacto</h3>
        <Link href="tel:+34655809853" className={style.enlaces}>655 809 853 </Link><br/>
        <Link href="mailto:lazafirinateatre@gmail.com" className={style.enlaces}>lazafirinateatre@gmail.com</Link>
      </div>

      <div className={style.seccion3}>
        <ul>
          <li><Link href="/espectaculos"> Espectáculos </Link></li>
          <li><Link href="/compania">La Compañía </Link></li>
          <li><Link href="/calendario"> Calendario </Link></li>
          <li><Link href="/contacto"> Contacto </Link></li>
        </ul>
      </div>
      
    </div>
  )
}
