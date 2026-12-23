import { render, screen } from '@testing-library/react';
import TherapyList from './therapy-list';
import { apiGet } from '../../lib/api';

vi.mock('next/server', () => ({ connection: async () => {} }));
vi.mock('../../lib/api', () => ({ apiGet: vi.fn() }));

describe('TherapyList', () => {
  it('renders therapies with their duration', async () => {
    vi.mocked(apiGet).mockResolvedValue([
      {
        id: 1,
        name: 'Rate-limit meditation',
        description: 'Breathe in, back off.',
        durationMinutes: 30,
      },
    ]);
    render(await TherapyList());
    expect(apiGet).toHaveBeenCalledWith('/therapies');
    expect(screen.getByText('Rate-limit meditation')).toBeInTheDocument();
    expect(screen.getByText(/30 min/)).toBeInTheDocument();
  });

  it('renders an empty state', async () => {
    vi.mocked(apiGet).mockResolvedValue([]);
    render(await TherapyList());
    expect(screen.getByText('No therapies yet.')).toBeInTheDocument();
  });
});
