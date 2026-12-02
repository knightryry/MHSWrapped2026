import Silk from '../components/Silk.jsx'
import SpecularButton from '../components/SpecularButton.jsx'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <Silk
        className="app-background"
        color="#1e009d"
        sheenColor="#ffffff"
        speed={8.1}
        scale={1.4}
        rotation={0}
        sheen={0.7}
        depth={0.5}
        glow={0.45}
        noiseIntensity={1.5}
        mouseInteraction
        clickRipple
        intro
        dpr={window.devicePixelRatio}
        style={{}}
      />
      <section className="app-content" aria-labelledby="app-title">
        <p className="app-eyebrow" style={{ fontFamily: 'SpotifyMix-Light' }}>MHS Wrapped 2026</p>
        <h2 id="app-title" style={{ fontFamily: 'SpotifyMix-Light' }}>Coming soon</h2>
        <div className="app-actions">
          <SpecularButton
            style={{ fontFamily: 'SpotifyMix-Light' }}
            onClick={() => window.location.href = 'https://forms.gle/uGaT3Zis5Jtds48S9'}
          >
            Student Form
          </SpecularButton>
          <SpecularButton
            style={{ fontFamily: 'SpotifyMix-Light' }}
            onClick={() => window.location.href = 'https://forms.gle/S6QsZGUEKYizKQVA9'}
          >
            Staff Form
          </SpecularButton>
        </div>
        <p className="hint" style={{ fontFamily: 'SpotifyMix-Light' }}>Closes 12/16/26</p>
      </section>
    </main>
  )
}

export default App
