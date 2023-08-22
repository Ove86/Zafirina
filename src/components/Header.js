import Link from 'next/link';
import {useState } from "react"
import style from "../styles/header.module.css"
import Image from 'next/image';

export default function Header() {

  let [open,setOpen] = useState(false)
  
  function abrir(){
    const menu = document.getElementById('dropdown_menu');
    const links = document.getElementById('Phone')
    setOpen(!open)
    if(open){
      links.style.display= "none"
    }else{
      links.style.display = "flex"
    }
  }
  
 
  return (
    <>
    <nav className={style.navbar}>
      <Link className={style.logo} href="/"> 
          <Image src='/img/logo.png' height="33" width="117" alt="Logo La Zafirina"/>
      </Link>
      <div className={style.mainLinks}>
        <ul>
          <li><Link href="/espectaculos"> Espectáculos </Link></li>
          <li><Link href="/compania">La Compañía </Link></li>
          <li><Link href="/calendario"> Calendario </Link></li>
          <li><Link href="/contacto"> Contacto </Link></li>
        </ul>
      </div>          
      <button className={`${style.barras} "animate__animated animate__rubberBand"`} onClick={abrir} >
        <i className={open ? "fa-solid fa-x fa-xl":"fa-solid fa-bars fa-xl"} id="dropdown_menu"></i>
      </button>
    </nav>
      <div className={style.navLinks} id='Phone'>
        <ul>
          <li><Link href="/espectaculos"> Espectáculos </Link></li>
          <li><Link href="/compania">La Compañía </Link></li>
          <li><Link href="/calendario"> Calendario </Link></li>
          <li><Link href="/contacto"> Contacto </Link></li>
        </ul>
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
          
          <div className={style.contacto}>
            <Link href="tel:+34655809853"><i className="fa-solid fa-phone fa-xs"></i> 655 809 853 </Link>
            <Link href="mailto:lazafirinateatre@gmail.com"><i className="fa-solid fa-envelope fa-xs"></i> lazafirinateatre@gmail.com </Link>
          </div>
        
      </div>
    </>
  )
}

