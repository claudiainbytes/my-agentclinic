import { render, screen } from '@testing-library/react';
import AppointmentList from './appointment-list';
import { apiGet } from '../../lib/api';

vi.mock('next/server', () => ({ connection: async () => {} }));
vi.mock('../../lib/api', () => ({ apiGet: vi.fn() }));

describe('AppointmentList', () => {
  it('renders the schedule with agent and therapy', async () => {
    vi.mocked(apiGet).mockResolvedValue([
      {
        id: 1,
        scheduledAt: '2027-01-05T10:00:00.000Z',
        createdAt: '',
        agent: { id: 1, name: 'Pixel' },
        therapy: { id: 2, name: 'Rate-limit meditation', durationMinutes: 30 },
      },
    ]);
    render(await AppointmentList());
    expect(apiGet).toHaveBeenCalledWith('/appointments');
    expect(screen.getByText(/Pixel · Rate-limit meditation/)).toBeInTheDocument();
  });

  it('renders an empty state', async () => {
    vi.mocked(apiGet).mockResolvedValue([]);
    render(await AppointmentList());
    expect(screen.getByText('No appointments booked yet.')).toBeInTheDocument();
  });
});
