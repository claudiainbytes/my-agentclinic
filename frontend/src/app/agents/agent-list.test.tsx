import { render, screen } from '@testing-library/react';
import AgentList from './agent-list';
import { apiGet } from '../../lib/api';

vi.mock('next/server', () => ({ connection: async () => {} }));
vi.mock('../../lib/api', () => ({ apiGet: vi.fn() }));

describe('AgentList', () => {
  it('renders agents from the API', async () => {
    vi.mocked(apiGet).mockResolvedValue([
      { id: 1, name: 'Pixel', description: 'Copywriter', createdAt: '' },
      { id: 2, name: 'Bolt', description: '', createdAt: '' },
    ]);
    render(await AgentList());
    expect(apiGet).toHaveBeenCalledWith('/agents');
    expect(screen.getByText('Pixel')).toBeInTheDocument();
    expect(screen.getByText('Copywriter')).toBeInTheDocument();
    expect(screen.getByText('Bolt')).toBeInTheDocument();
  });

  it('renders an empty state', async () => {
    vi.mocked(apiGet).mockResolvedValue([]);
    render(await AgentList());
    expect(screen.getByText('No agents yet.')).toBeInTheDocument();
  });
});
