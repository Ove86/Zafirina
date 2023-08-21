import Link from 'next/link'
import style from "../styles/footer.module.css"

export default function Footer() {
  return (
    <div className={style.container}>
      <div className={style.direccion}>
        <h3 >La Zafirina</h3>
        <Link href="tel:+34655809853" className={style.enlaces}>655 809 853 </Link><br/>
        <Link href="mailto:lazafirinateatre@gmail.com" className={style.enlaces}>lazafirinateatre@gmail.com</Link>
      </div>
      <div className={style.RSociales}>
        <Link href="https://www.youtube.com/@lazafirina3623" target="blank"> 
          <i className="fa-brands fa-youtube fa-l" ></i>
        </Link>
        <Link href="https://www.instagram.com/la_zafirina/" target="blank"> 
          <i className="fa-brands fa-instagram fa-l"></i>
        </Link>
        <Link href="https://www.facebook.com/lazafirina" target="blank">
          <i className="fa-brands fa-facebook fa-l"></i>
        </Link>
        <Link href="https://twitter.com/Lazafirina" target="blank">
          <i className="fa-brands fa-twitter fa-l"></i>
         </Link>
      </div>
      
    </div>
  )
}
