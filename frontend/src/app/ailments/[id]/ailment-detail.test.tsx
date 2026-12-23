import { render, screen } from '@testing-library/react';
import AilmentDetail from './ailment-detail';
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

describe('AilmentDetail', () => {
  it('renders the ailment and the therapies that address it', async () => {
    vi.mocked(apiGet).mockResolvedValue({
      id: 1,
      name: 'Prompt fatigue',
      description: 'Too many rewrites',
      therapies: [
        {
          id: 2,
          name: 'Rate-limit meditation',
          description: 'Breathe',
          durationMinutes: 30,
        },
      ],
    });
    render(await AilmentDetail({ params: Promise.resolve({ id: '1' }) }));
    expect(apiGet).toHaveBeenCalledWith('/ailments/1');
    expect(
      screen.getByRole('heading', { name: 'Prompt fatigue' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Rate-limit meditation')).toBeInTheDocument();
  });

  it('shows the not-found page for an unknown ailment', async () => {
    vi.mocked(apiGet).mockRejectedValue(new ApiError(404, 'nope'));
    await expect(
      AilmentDetail({ params: Promise.resolve({ id: '999' }) }),
    ).rejects.toThrow('NEXT_NOT_FOUND');
  });
});
