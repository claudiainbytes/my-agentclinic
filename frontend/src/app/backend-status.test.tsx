import { render, screen } from '@testing-library/react';
import { getBackendState, StatusBadge } from './backend-status';

const reply = (ok: boolean, body: unknown) =>
  (async () => ({ ok, json: async () => body })) as unknown as typeof fetch;

describe('getBackendState', () => {
  it('is ok when /health returns status ok', async () => {
    expect(await getBackendState(reply(true, { status: 'ok' }))).toBe('ok');
  });
  it('is down on a non-2xx response', async () => {
    expect(await getBackendState(reply(false, {}))).toBe('down');
  });
  it('is down when the request fails', async () => {
    const failing = (async () => {
      throw new Error('ECONNREFUSED');
    }) as unknown as typeof fetch;
    expect(await getBackendState(failing)).toBe('down');
  });
});

describe('StatusBadge', () => {
  it('shows the backend status', () => {
    render(<StatusBadge state="ok" />);
    expect(screen.getByRole('status')).toHaveTextContent('Backend: OK');
  });
});
