import { render, screen } from '@testing-library/react';
import Home from './page';

vi.mock('./backend-status', () => ({
  default: () => null,
  StatusBadge: () => null,
}));

describe('Home page', () => {
  it('renders the AgentClinic title', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { name: 'AgentClinic' }),
    ).toBeInTheDocument();
  });

  it('renders the navigation placeholders', () => {
    render(<Home />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    for (const label of ['Agents', 'Ailments', 'Therapies', 'Appointments']) {
      expect(nav).toHaveTextContent(label);
    }
  });
});
