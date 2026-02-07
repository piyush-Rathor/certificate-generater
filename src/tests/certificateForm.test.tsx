import { render, screen, fireEvent } from '@testing-library/react';
import { CertificateForm } from '@/components/forms/CertificateForm';
import { Provider } from 'react-redux';
import { store } from '@/store';

describe('CertificateForm', () => {
  it('renders all fields', () => {
    render(
      <Provider store={store}>
        <CertificateForm />
      </Provider>
    );
    expect(screen.getByLabelText(/Recipient Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Event\/Reason/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Organization/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Template/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Primary Color/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Logo/i)).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    render(
      <Provider store={store}>
        <CertificateForm />
      </Provider>
    );
    fireEvent.submit(screen.getByRole('button', { name: /Update Preview/i }));
    expect(await screen.findAllByText(/required/i)).toHaveLength(4);
  });
});
