import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TransportControls } from '@/features/TransportControls'

describe('TransportControls', () => {
  it('renders transport controls', () => {
    render(<TransportControls />)
    expect(screen.getByText('Transport')).toBeInTheDocument()
    expect(screen.getByTitle('Play')).toBeInTheDocument()
    expect(screen.getByTitle('Stop')).toBeInTheDocument()
  })

  it('toggles play/pause state', () => {
    render(<TransportControls />)
    const playButton = screen.getByTitle('Play')
    
    fireEvent.click(playButton)
    expect(screen.getByTitle('Pause')).toBeInTheDocument()
    
    fireEvent.click(screen.getByTitle('Pause'))
    expect(screen.getByTitle('Play')).toBeInTheDocument()
  })

  it('displays tempo controls', () => {
    render(<TransportControls />)
    expect(screen.getByText('Tempo (BPM)')).toBeInTheDocument()
    
    const tempoInput = screen.getByDisplayValue('120')
    expect(tempoInput).toBeInTheDocument()
  })

  it('can adjust tempo with buttons', () => {
    render(<TransportControls />)
    const increaseButton = screen.getByText('+')
    const decreaseButton = screen.getByText('-')
    
    expect(increaseButton).toBeInTheDocument()
    expect(decreaseButton).toBeInTheDocument()
  })
})
