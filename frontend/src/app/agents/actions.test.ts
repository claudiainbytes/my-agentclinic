import { redirect } from 'next/navigation';
import { createAgent } from './actions';
import { ApiError, apiPost } from '../../lib/api';

vi.mock('next/navigation', () => ({ redirect: vi.fn() }));
vi.mock('../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../lib/api')>()),
  apiPost: vi.fn(),
}));

const form = (name: string, description = '') => {
  const data = new FormData();
  data.set('name', name);
  data.set('description', description);
  return data;
};

describe('createAgent', () => {
  beforeEach(() => vi.clearAllMocks());

  it('posts the agent and redirects to the list', async () => {
    vi.mocked(apiPost).mockResolvedValue({ id: 4 });
    await createAgent({}, form('Nova', 'Tired'));
    expect(apiPost).toHaveBeenCalledWith('/agents', {
      name: 'Nova',
      description: 'Tired',
    });
    expect(redirect).toHaveBeenCalledWith('/agents');
  });

  it('returns the validation error for a missing name', async () => {
    vi.mocked(apiPost).mockRejectedValue(
      new ApiError(400, 'name should not be empty'),
    );
    const state = await createAgent({}, form(''));
    expect(state).toEqual({ error: 'name should not be empty' });
    expect(redirect).not.toHaveBeenCalled();
  });
});
