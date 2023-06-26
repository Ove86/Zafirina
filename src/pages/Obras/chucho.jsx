import { Link } from 'react-router-dom'
import { useEffect} from "react"
import Navbar from '/src/components/Navbar'
import Footer from '/src/components/footer'

export default function Chucho() {
  useEffect(()=>{
    document.title = 'La Zafirina | Chucho'
  })
  return (
    <>
    <Navbar />
    <div>CHUCHO</div>
    <Footer />
    </>
  )
}
