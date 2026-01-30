import { useState } from "react"
import { Play, Pause, Square, SkipBack, SkipForward } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function TransportControls() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [tempo, setTempo] = useState(120)

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleStop = () => {
    setIsPlaying(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transport</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Button variant="outline" size="icon" title="Rewind">
            <SkipBack className="h-4 w-4" />
          </Button>
          <Button
            variant={isPlaying ? "destructive" : "default"}
            size="icon"
            onClick={handlePlayPause}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </Button>
          <Button variant="outline" size="icon" onClick={handleStop} title="Stop">
            <Square className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" title="Fast Forward">
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Tempo (BPM)</label>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTempo(Math.max(20, tempo - 1))}
            >
              -
            </Button>
            <input
              type="number"
              value={tempo}
              onChange={(e) => setTempo(parseInt(e.target.value) || 120)}
              className="flex h-10 w-20 rounded-md border border-input bg-background px-3 py-2 text-sm text-center"
              min="20"
              max="300"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTempo(Math.min(300, tempo + 1))}
            >
              +
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
