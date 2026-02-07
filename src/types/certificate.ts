export type CertificateData = {
  name: string;
  event: string;
  date: string;
  organization: string;
  template: 'default' | 'modern' | 'classic';
  logo: string; // base64 or url
  color: string;
};
