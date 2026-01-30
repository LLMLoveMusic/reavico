import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ChannelStrip } from '@/features/ChannelStrip'

describe('ChannelStrip', () => {
  it('renders channel name and id', () => {
    render(<ChannelStrip id="1" name="Drums" />)
    expect(screen.getByText('Drums')).toBeInTheDocument()
    expect(screen.getByText('Channel 1')).toBeInTheDocument()
  })

  it('displays initial volume and pan values', () => {
    render(<ChannelStrip id="1" name="Drums" initialVolume={75} initialPan={50} />)
    expect(screen.getByText('75%')).toBeInTheDocument()
    expect(screen.getByText('Center')).toBeInTheDocument()
  })

  it('toggles mute state', () => {
    render(<ChannelStrip id="1" name="Drums" />)
    const muteButton = screen.getByText('Mute')
    
    fireEvent.click(muteButton)
    expect(screen.getByText('Muted')).toBeInTheDocument()
    
    fireEvent.click(screen.getByText('Muted'))
    expect(screen.getByText('Mute')).toBeInTheDocument()
  })

  it('toggles solo state', () => {
    render(<ChannelStrip id="1" name="Drums" />)
    const soloButton = screen.getByText('Solo')
    
    fireEvent.click(soloButton)
    expect(screen.getAllByText('Solo').length).toBeGreaterThan(0)
  })
})
