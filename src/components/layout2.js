import Head from 'next/head'
import NavbarDos from './NavbarDos'
import Footer from './footer'

export default function LayoutDos({children,title= '',description=''}) {
  return (
    <>
      <Head>
        <title>{`La Zafirina | ${title}`}</title>
        <meta name="description" content={description}></meta>
      </Head>

      <NavbarDos />
      {children}
      <Footer />
        
    </>
  )
}