import { render, screen } from '@testing-library/react';
import AilmentList from './ailment-list';
import { apiGet } from '../../lib/api';

vi.mock('next/server', () => ({ connection: async () => {} }));
vi.mock('../../lib/api', () => ({ apiGet: vi.fn() }));

describe('AilmentList', () => {
  it('renders ailments from the API', async () => {
    vi.mocked(apiGet).mockResolvedValue([
      { id: 1, name: 'Prompt fatigue', description: 'Too many rewrites' },
    ]);
    render(await AilmentList());
    expect(apiGet).toHaveBeenCalledWith('/ailments');
    expect(screen.getByText('Prompt fatigue')).toBeInTheDocument();
    expect(screen.getByText('Too many rewrites')).toBeInTheDocument();
  });

  it('renders an empty state', async () => {
    vi.mocked(apiGet).mockResolvedValue([]);
    render(await AilmentList());
    expect(screen.getByText('No ailments yet.')).toBeInTheDocument();
  });
});
