export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  program: string;
  file: string;
  verificationUrl?: string;
}

export const certificates: Certificate[] = [
  {
    id: "google-data-analytics",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    program: "Merit America",
    file: "/certificates/google-data-analytics.pdf",
  },
];