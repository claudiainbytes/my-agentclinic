import { render, screen } from '@testing-library/react';
import { notFound } from 'next/navigation';
import AgentDetail from './agent-detail';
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

describe('AgentDetail', () => {
  it('renders the agent', async () => {
    vi.mocked(apiGet).mockResolvedValue({
      id: 1,
      name: 'Pixel',
      description: 'Copywriter',
      createdAt: '2026-12-23T10:00:00.000Z',
      ailments: [
        { id: 3, name: 'Prompt fatigue', description: 'Too many rewrites' },
      ],
    });
    render(await AgentDetail({ params: Promise.resolve({ id: '1' }) }));
    expect(apiGet).toHaveBeenCalledWith('/agents/1');
    expect(screen.getByRole('heading', { name: 'Pixel' })).toBeInTheDocument();
    expect(screen.getByText('Copywriter')).toBeInTheDocument();
    expect(screen.getByText('Prompt fatigue')).toBeInTheDocument();
  });

  it('shows an empty state when the agent has no ailments', async () => {
    vi.mocked(apiGet).mockResolvedValue({
      id: 4,
      name: 'Nova',
      description: '',
      createdAt: '2026-12-23T10:00:00.000Z',
      ailments: [],
    });
    render(await AgentDetail({ params: Promise.resolve({ id: '4' }) }));
    expect(screen.getByText('No ailments recorded.')).toBeInTheDocument();
  });

  it('shows the not-found page for an unknown agent', async () => {
    vi.mocked(apiGet).mockRejectedValue(new ApiError(404, 'nope'));
    await expect(
      AgentDetail({ params: Promise.resolve({ id: '999' }) }),
    ).rejects.toThrow('NEXT_NOT_FOUND');
    expect(notFound).toHaveBeenCalled();
  });
});
