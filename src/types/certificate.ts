export type CertificateData = {
  name: string;
  event: string;
  date: string;
  organization: string;
  heading: string;
  description: string;
  template: 'horizontal' | 'vertical';
  logo: string; // base64 or url
  color: string;
};
