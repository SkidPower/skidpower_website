import type { IsoCertificateId } from "@/lib/i18n";

export interface IsoCertificate {
  id: IsoCertificateId;
  issuer: string;
  image: string;
  pdf: string;
  width: number;
  height: number;
}

/**
 * Current ISO 9001:2015 certificates (cycle 2026–2028).
 * Masters are rendered from the original PDFs issued by RINA / IQNet; when the
 * certificate is renewed, replace the files in public/assets/iso and the dates
 * in lib/i18n.ts (`iso` section).
 */
export const ISO_CERTIFICATES: IsoCertificate[] = [
  {
    id: "rina",
    issuer: "RINA",
    image: "/assets/iso/skid-power-iso-9001-rina.jpg",
    pdf: "/assets/iso/skid-power-iso-9001-rina.pdf",
    width: 1547,
    height: 2190,
  },
  {
    id: "iqnet",
    issuer: "IQNet",
    image: "/assets/iso/skid-power-iso-9001-iqnet.jpg",
    pdf: "/assets/iso/skid-power-iso-9001-iqnet.pdf",
    width: 1547,
    height: 2190,
  },
];

/** Validity check address printed on the RINA certificate itself. */
export const ISO_VERIFY_URL = "https://www.rina.org";
