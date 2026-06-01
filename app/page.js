export default function Home() {
  return (
    <html>
      <head>
        <title>Next.js on waiyanmt.com</title>
      </head>
      <body style={{
        margin: 0,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '4rem', margin: 0 }}>Hello World!</h1>
        <p style={{ fontSize: '1.5rem', opacity: 0.9 }}>Next.js on waiyanmt.com 🚀</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.6, marginTop: '2rem' }}>
          Hosted behind Traefik with auto HTTPS
        </p>
      </body>
    </html>
  );
}