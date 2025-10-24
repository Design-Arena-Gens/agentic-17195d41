export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #4f46e5, #06b6d4)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{
        fontSize: '4rem',
        fontWeight: 'bold',
        color: 'white',
        margin: 0,
        textShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        Hello World!
      </h1>
      <p style={{
        fontSize: '1.5rem',
        color: 'rgba(255, 255, 255, 0.9)',
        marginTop: '1rem'
      }}>
        Welcome to your Next.js app
      </p>
    </main>
  );
}
