import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Home page', () => {
  it('renders the welcome heading', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { name: 'Welcome to AgentClinic' }),
    ).toBeInTheDocument();
  });
});
