import { Link } from 'react-router-dom'
import '../styles/footer.css'

export default function Footer() {
  return (
    <div className="container-footer">
      <div className="direccion-footer">
        <h3 >La Zafirina</h3>
        <Link to="tel:+34655809853" className='enlaces'>655 809 853 </Link><br/>
        <Link to="mailto:lazafirinateatre@gmail.com" className='enlaces'>lazafirinateatre@gmail.com</Link>
      </div>
      <div className="Rsociales-footer">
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
      
    </div>
  )
}
