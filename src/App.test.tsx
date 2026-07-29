import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import App from './App'

describe('Olivetti Vivo experience', () => {
  beforeEach(() => {
    window.location.hash = '#/explore'
    localStorage.clear()
    sessionStorage.clear()
  })

  it('enters the experience with the advertised Enter shortcut', async () => {
    window.location.hash = '#/'
    const user = userEvent.setup()
    render(<App />)

    await user.keyboard('{Enter}')

    expect(await screen.findByRole('heading', { name: /Da che punto di vista/i })).toBeInTheDocument()
    expect(window.location.hash).toBe('#/explore')
  })

  it('reaches the first story in three editorial selections', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: /Architettura/i }))
    expect(await screen.findByRole('heading', { name: 'Che cosa vuoi esplorare?' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Come costruisce un'impresa/i }))
    expect(await screen.findByRole('heading', { name: /Come costruisce un'impresa/i })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Apri il racconto: Officine ICO/i }))
    expect(await screen.findByRole('heading', { name: /Officine ICO: una fabbrica/i })).toBeInTheDocument()
    expect(window.location.hash).toBe('#/story/officine-ico')
  })

  it('changes language without losing the current story', async () => {
    window.location.hash = '#/story/officine-ico'
    const user = userEvent.setup()
    render(<App />)

    await user.click(await screen.findByRole('button', { name: 'ES' }))
    expect(await screen.findByRole('heading', { name: /Talleres ICO/i })).toBeInTheDocument()
    expect(window.location.hash).toBe('#/story/officine-ico')
    await waitFor(() => expect(document.documentElement.lang).toBe('es'))
  })
})
