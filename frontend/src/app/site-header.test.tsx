import { render, screen } from '@testing-library/react';
import SiteHeader from './site-header';

vi.mock('./backend-status', () => ({
  default: () => null,
  StatusBadge: () => null,
}));

describe('SiteHeader', () => {
  it('renders the AgentClinic title', () => {
    render(<SiteHeader />);
    expect(
      screen.getByRole('heading', { name: 'AgentClinic' }),
    ).toBeInTheDocument();
  });

  it('renders navigation links to each section', () => {
    render(<SiteHeader />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav).toBeInTheDocument();
    const hrefs = {
      Agents: '/agents',
      Ailments: '/ailments',
      Therapies: '/therapies',
      Appointments: '/appointments',
    };
    for (const [label, href] of Object.entries(hrefs)) {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href,
      );
    }
  });
});
