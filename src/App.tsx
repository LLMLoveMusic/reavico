import { ChannelStrip } from "./features/ChannelStrip"
import { TransportControls } from "./features/TransportControls"

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50">Reavico</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Avant-garde DAW Controller - Modern UI for Music Creation
          </p>
        </header>

        <div className="grid gap-6">
          <TransportControls />

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-50">Mixer</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <ChannelStrip id="1" name="Drums" initialVolume={80} />
              <ChannelStrip id="2" name="Bass" initialVolume={70} />
              <ChannelStrip id="3" name="Guitar" initialVolume={65} />
              <ChannelStrip id="4" name="Vocals" initialVolume={85} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
