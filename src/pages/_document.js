import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="es">
      <Head>
        <meta charSet="UTF-8"/>
        <meta name="google-site-verification" content="IhQrPLPxu6MKGw9MQ4Jn1o0kVjdgmHqNykwn7md0mdo"/>
        <meta name="theme-color" content="#ffffff"/>
        <meta property="og:site_name" content="ARC"/>
        <meta property="og:url" content="https://www.lazafirina.com"/>
        <meta property="og:locale" content="es_ES"/>
        <meta property="og:title" content="ARC - Fabricación y reparación de ropa motera"/>
        <meta property="og:type" content="website" />
        <meta property="og:description" content="Monos de 1 y 2 piezas, cazadoras, pantalones, vaqueros con kevlar, cordura. Fabricación a medida y personalizada en piel. Fabricación en España." />
        <meta property="og:site_name" content="ARC"/>
        <meta property="og:image" content="/img/logoBlack.png" />
        <meta property="og:image:secure_url" content="https://www.arcmoto.com/img/logoBlack.png"/>
        <meta property="og:image:alt" content="Logo ARC" />
        <link rel="icon" type="image/jpg" href="img/favicon.ico"/>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin={'true'}/>
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700;900&display=swap" rel="stylesheet"/>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" integrity="sha512-z3gLpd7yknf1YoNbCzqRKc4qyor8gaKU1qmn+CShxbuBusANI9QpRohGBreCFkKxLhei6S9CQXFEbbKuqLg0DA==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
