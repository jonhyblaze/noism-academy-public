import { Html, Head, Main, NextScript} from "next/document"

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Viewport is usually added by Next automatically via _app, but it's safe: */}
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#000000" />
        <meta name="format-detection" content="telephone=no" />

        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />

        {/* Optional preconnects – uncomment if you want */}
         {/*<link rel="preconnect" href="https://player.vimeo.com" /> */}

      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
