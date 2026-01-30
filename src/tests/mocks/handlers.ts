import { http, HttpResponse } from 'msw'

export const handlers = [
  // Example API handlers
  http.get('/api/tracks', () => {
    return HttpResponse.json([
      { id: '1', name: 'Drums', volume: 80, pan: 50 },
      { id: '2', name: 'Bass', volume: 70, pan: 50 },
      { id: '3', name: 'Guitar', volume: 65, pan: 50 },
      { id: '4', name: 'Vocals', volume: 85, pan: 50 },
    ])
  }),

  http.post('/api/tracks/:id/volume', async ({ params, request }) => {
    const { id } = params
    const { volume } = await request.json() as { volume: number }
    return HttpResponse.json({ id, volume, success: true })
  }),

  http.post('/api/transport/play', () => {
    return HttpResponse.json({ playing: true, success: true })
  }),

  http.post('/api/transport/stop', () => {
    return HttpResponse.json({ playing: false, success: true })
  }),
]
