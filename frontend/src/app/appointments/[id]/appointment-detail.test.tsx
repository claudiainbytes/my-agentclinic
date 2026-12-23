import { render, screen } from '@testing-library/react';
import AppointmentDetail from './appointment-detail';
import { ApiError, apiGet } from '../../../lib/api';

vi.mock('next/server', () => ({ connection: async () => {} }));
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
}));
vi.mock('../../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../../lib/api')>()),
  apiGet: vi.fn(),
}));

describe('AppointmentDetail', () => {
  it('renders agent, therapy and time', async () => {
    vi.mocked(apiGet).mockResolvedValue({
      id: 1,
      scheduledAt: '2027-01-05T10:00:00.000Z',
      createdAt: '',
      agent: { id: 1, name: 'Pixel' },
      therapy: { id: 2, name: 'Rate-limit meditation', durationMinutes: 30 },
    });
    render(await AppointmentDetail({ params: Promise.resolve({ id: '1' }) }));
    expect(apiGet).toHaveBeenCalledWith('/appointments/1');
    expect(screen.getByRole('link', { name: 'Pixel' })).toHaveAttribute(
      'href',
      '/agents/1',
    );
    expect(screen.getByText(/Rate-limit meditation/)).toBeInTheDocument();
    expect(screen.getByText(/2027/)).toBeInTheDocument();
  });

  it('shows the not-found page for an unknown appointment', async () => {
    vi.mocked(apiGet).mockRejectedValue(new ApiError(404, 'nope'));
    await expect(
      AppointmentDetail({ params: Promise.resolve({ id: '999' }) }),
    ).rejects.toThrow('NEXT_NOT_FOUND');
  });
});
