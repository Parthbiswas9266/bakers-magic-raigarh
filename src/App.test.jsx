import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App smoke tests', () => {
  it('renders the main heading', () => {
    render(<App />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent(/An Elevated\s+Cake & Cafe\s*Experience/i)
  })

  it('does not render the "100% Pure veg kitchen" card', () => {
    render(<App />)
    expect(screen.queryByText(/Pure veg kitchen/i)).not.toBeInTheDocument()
  })

  it('renders the "Eggless" stat card', () => {
    render(<App />)
    expect(screen.getByText('Eggless')).toBeInTheDocument()
  })

  it('does not contain any em-dashes in rendered text', () => {
    const { container } = render(<App />)
    expect(container.textContent).not.toContain('—')
  })

  it("displays © 2026 Baker's Magick, Raigarh. in the footer", () => {
    render(<App />)
    expect(
      screen.getByText("© 2026 Baker's Magick, Raigarh.")
    ).toBeInTheDocument()
  })
})
