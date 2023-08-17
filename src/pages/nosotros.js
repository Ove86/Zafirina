import Image from "next/image"
import foto from "/public/img/espectaculos/6YMACP.webp"


export default function Nosotros() {
  return (
  <>
    <div>Nosotros</div>
  <div>
  <Image src={foto} width={800} height={500} alt="fiti"/>
  </div>
  </>
  )
}