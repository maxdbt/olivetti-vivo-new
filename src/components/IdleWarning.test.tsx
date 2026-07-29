import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IdleWarning } from './IdleWarning'

describe('IdleWarning', () => {
  it('stays hidden before the warning threshold', () => {
    const { container } = render(<IdleWarning locale="it" seconds={null} onContinue={() => undefined} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('announces the countdown and resumes the session', async () => {
    const onContinue = vi.fn()
    render(<IdleWarning locale="it" seconds={12} onContinue={onContinue} />)

    expect(screen.getByRole('alertdialog')).toHaveTextContent("tornerà all'inizio tra 12 secondi")
    await userEvent.click(screen.getByRole('button', { name: 'Continua la visita' }))
    expect(onContinue).toHaveBeenCalledOnce()
  })
})
