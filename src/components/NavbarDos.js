import Link from 'next/link';
import style from '../styles/navbar.module.css'
import {useState} from "react"

export default function NavbarDos() {


  let [open,setOpen] = useState(false)
  
  function abrir(){
    const menu = document.querySelector('.navLinks');
    setOpen(!open)
    if(!open){
      menu.style.opacity = "1"
      menu.style.zIndex= "1"
    }else{
      menu.style.opacity = "0"
      menu.style.zIndex= "-2"
    }
  }
  
 
  return (
    <>
    <nav className={style.navbar}>
      <Link className="logo " href="/"> 
          <img src='/img/logoBlue.png' height="auto" width="117" alt="Logo La Zafirina"/>
      </Link>
      <button className="barras animate__animated animate__rubberBand" onClick={abrir} >
        <i className={open ? "fa-solid fa-x":"fa-solid fa-bars"} style={{color:"#7b7b7b"}} id="dropdown_menu"></i>
      </button>
    </nav>
      <div className='navLinks'>
          <div className="mainLinks">
            <ul>
              <li><Link href="/espectaculos"> Espectáculos </Link></li>
              <li><Link href="/compania">La Compañía </Link></li>
              <li><Link href="/calendario"> Calendario </Link></li>
              <li><Link href="/contacto"> Contacto </Link></li>
            </ul>
          </div>          
          <div className="RSociales">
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
          
          <div className="contacto">
            <Link href="tel:+34655809853"><i className="fa-solid fa-phone fa-xs"></i> 655 809 853 </Link><br/>
            <Link href="mailto:hola@lazafirina.com"><i className="fa-solid fa-envelope fa-xs"></i> hola@lazafirina.com </Link>
          </div>
        
      </div>
    </>
  )
}

