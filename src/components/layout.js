import Head from 'next/head'
import Header from './Header'
import Footer from './footer'

export default function Layout({children,title= '',description=''}) {
  return (
    <>
      <Head>
        <title>{`La Zafirina | ${title}`}</title>
        <meta name="description" content={description}></meta>
      </Head>

      <Header />
      {children}
      <Footer />
        
    </>
  )
}