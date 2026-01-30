import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"

interface ChannelStripProps {
  id: string
  name: string
  initialVolume?: number
  initialPan?: number
}

export function ChannelStrip({ 
  id, 
  name, 
  initialVolume = 75, 
  initialPan = 50 
}: ChannelStripProps) {
  const [volume, setVolume] = useState(initialVolume)
  const [pan, setPan] = useState(initialPan)
  const [isMuted, setIsMuted] = useState(false)
  const [isSolo, setIsSolo] = useState(false)

  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle className="text-lg">{name}</CardTitle>
        <CardDescription>Channel {id}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Volume</label>
          <Slider
            value={volume}
            onValueChange={setVolume}
            min={0}
            max={100}
            step={1}
          />
          <div className="text-xs text-gray-600 dark:text-gray-400 text-right">
            {volume}%
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Pan</label>
          <Slider
            value={pan}
            onValueChange={setPan}
            min={0}
            max={100}
            step={1}
          />
          <div className="text-xs text-gray-600 dark:text-gray-400 text-right">
            {pan < 50 ? `L ${50 - pan}` : pan > 50 ? `R ${pan - 50}` : "Center"}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              isMuted
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            {isMuted ? "Muted" : "Mute"}
          </button>
          <button
            onClick={() => setIsSolo(!isSolo)}
            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              isSolo
                ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
                : "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            {isSolo ? "Solo" : "Solo"}
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
