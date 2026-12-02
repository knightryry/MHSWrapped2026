import '../components/Silk.jsx'
import Silk from '../components/Silk.jsx'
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
    </main>
  )
}

export default App
