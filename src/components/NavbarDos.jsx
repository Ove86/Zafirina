import { Link, Outlet } from "react-router-dom"
import '../styles/navbar.css'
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
    <nav className="navbar">
      <Link className="logo " to="/"> 
          <img src='src/img/logoBlack.png' height="auto" width="117" alt="Logo La Zafirina"/>
      </Link>
      <button className="barras animate__animated animate__rubberBand" onClick={abrir} >
        <i className={open ? "fa-solid fa-x":"fa-solid fa-bars"} style={{color:"black"}} id="dropdown_menu"></i>
      </button>
    </nav>
      <div className='navLinks'>
          <div className="mainLinks">
            <ul>
              <li><Link to="/espectaculos"> Espectáculos </Link></li>
              <li><Link to="/compania">La Compañía </Link></li>
              <li><Link to="/calendario"> Calendario </Link></li>
              <li><Link to="/contacto"> Contacto </Link></li>
            </ul>
          </div>          
          <div className="RSociales">
            <Link to="https://www.youtube.com/channel/UCdixLz1D6JukLIVo-_gV2kg" target="blank"> 
              <i className="fa-brands fa-youtube fa-l" ></i>
            </Link>
            <Link to="https://www.instagram.com/la_zafirina/" target="blank"> 
              <i className="fa-brands fa-instagram fa-l"></i>
            </Link>
            <Link to="https://www.facebook.com/lazafirina" target="blank">
              <i className="fa-brands fa-facebook fa-l"></i>
            </Link>
            <Link to="https://twitter.com/Lazafirina" target="blank">
              <i className="fa-brands fa-twitter fa-l"></i>
            </Link>
          </div>
          
          <div className="contacto">
            <Link to="tel:+34655809853"><i className="fa-solid fa-phone fa-xs"></i> 655 809 853 </Link><br/>
            <Link to="mailto:hola@lazafirina.com"><i className="fa-solid fa-envelope fa-xs"></i> hola@lazafirina.com </Link>
          </div>
        
      </div>
    
    <Outlet />
    </>
  )
}

