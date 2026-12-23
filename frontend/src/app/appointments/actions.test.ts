import { redirect } from 'next/navigation';
import { bookAppointment } from './actions';
import { ApiError, apiPost } from '../../lib/api';

vi.mock('next/navigation', () => ({ redirect: vi.fn() }));
vi.mock('../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../lib/api')>()),
  apiPost: vi.fn(),
}));

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
};

describe('bookAppointment', () => {
  beforeEach(() => vi.clearAllMocks());

  it('posts the booking and redirects to its detail page', async () => {
    vi.mocked(apiPost).mockResolvedValue({ id: 1 });
    await bookAppointment(
      {},
      form({ agentId: '1', therapyId: '2', scheduledAt: '2027-01-05T10:00' }),
    );
    expect(apiPost).toHaveBeenCalledWith('/appointments', {
      agentId: 1,
      therapyId: 2,
      scheduledAt: new Date('2027-01-05T10:00').toISOString(),
    });
    expect(redirect).toHaveBeenCalledWith('/appointments/1');
  });

  it('asks for a time when none is given', async () => {
    const state = await bookAppointment(
      {},
      form({ agentId: '1', therapyId: '2', scheduledAt: '' }),
    );
    expect(state.error).toMatch(/date and time/);
    expect(apiPost).not.toHaveBeenCalled();
  });

  it('shows the backend error for an unknown agent', async () => {
    vi.mocked(apiPost).mockRejectedValue(new ApiError(400, 'Unknown agent 9'));
    const state = await bookAppointment(
      {},
      form({ agentId: '9', therapyId: '2', scheduledAt: '2027-01-05T10:00' }),
    );
    expect(state).toEqual({ error: 'Unknown agent 9' });
    expect(redirect).not.toHaveBeenCalled();
  });
});
