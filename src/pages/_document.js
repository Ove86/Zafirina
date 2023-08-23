import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="es">
      <Head>
        <meta charSet="UTF-8"/>
        <meta name="theme-color" content="#000"/>
        <meta property="og:site_name" content="La Zafirina"/>
        <meta property="og:url" content="https://www.lazafirina.com"/>
        <meta property="og:locale" content="es_ES"/>
        <meta property="og:title" content="La Zafirina - Compañía de teatro"/>
        <meta property="og:type" content="website" />
        <meta property="og:description" content="Artefacto escénico. Trinchera teatral." />
        <meta property="og:site_name" content="ARC"/>
        <meta property="og:image" content="/img/logoBlack.png" />
        <meta property="og:image:secure_url" content="https://www.lazafirina.com/img/logoBlack.png"/>
        <meta property="og:image:alt" content="Logo La Zafirina" />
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
