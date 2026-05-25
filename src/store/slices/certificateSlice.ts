import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { CertificateData } from '@/types/certificate';

interface CertificateState {
  data: CertificateData;
}

const initialState: CertificateState = {
  data: {
    name: '',
    event: '',
    date: '',
    organization: '',
    heading: 'This Certificate is Proudly Presented to',
    description: 'for outstanding achievement and demonstrated excellence in',
    template: 'horizontal',
    logo: '',
    color: '#2563eb',
  },
};

const certificateSlice = createSlice({
  name: 'certificate',
  initialState,
  reducers: {
    setCertificateData: (state, action: PayloadAction<Partial<CertificateData>>) => {
      state.data = { ...state.data, ...action.payload };
    },
    resetCertificate: (state) => {
      state.data = initialState.data;
    },
  },
});

export const { setCertificateData, resetCertificate } = certificateSlice.actions;
export default certificateSlice.reducer;
