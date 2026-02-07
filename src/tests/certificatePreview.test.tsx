import { render, screen } from '@testing-library/react';
import { CertificatePreview } from '@/components/certificate/CertificatePreview';
import { Provider } from 'react-redux';
import { store } from '@/store';

describe('CertificatePreview', () => {
  it('renders certificate preview with default values', () => {
    render(
      <Provider store={store}>
        <CertificatePreview />
      </Provider>
    );
    expect(screen.getByText(/Certificate of Achievement/i)).toBeInTheDocument();
    expect(screen.getByText(/Recipient Name/i)).toBeInTheDocument();
    expect(screen.getByText(/Event\/Reason/i)).toBeInTheDocument();
    expect(screen.getByText(/Organization/i)).toBeInTheDocument();
  });
});
