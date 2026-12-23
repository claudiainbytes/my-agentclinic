import { render, screen } from '@testing-library/react';
import BookingForm from './booking-form';

vi.mock('../actions', () => ({ bookAppointment: vi.fn() }));

describe('BookingForm', () => {
  it('offers the agents and therapies and a time field', () => {
    render(
      <BookingForm
        agents={[{ id: 1, name: 'Pixel', description: '', createdAt: '' }]}
        therapies={[
          {
            id: 2,
            name: 'Rate-limit meditation',
            description: '',
            durationMinutes: 30,
          },
        ]}
      />,
    );
    expect(screen.getByRole('option', { name: 'Pixel' })).toBeInTheDocument();
    expect(
      screen.getByRole('option', { name: 'Rate-limit meditation (30 min)' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Date and time')).toBeRequired();
    expect(
      screen.getByRole('button', { name: 'Book appointment' }),
    ).toBeInTheDocument();
  });
});
