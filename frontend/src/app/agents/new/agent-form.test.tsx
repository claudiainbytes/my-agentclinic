import { render, screen } from '@testing-library/react';
import AgentForm from './agent-form';

vi.mock('../actions', () => ({ createAgent: vi.fn() }));

describe('AgentForm', () => {
  it('has a required name field and a submit button', () => {
    render(<AgentForm />);
    expect(screen.getByLabelText('Name')).toBeRequired();
    expect(screen.getByLabelText('Description')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Add agent' }),
    ).toBeInTheDocument();
  });
});
