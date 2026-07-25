export const CAUSES = [
  "General Fund",
  "Women Empowerment",
  "Education & Livelihoods",
  "Health & Equality",
  "Climate Action",
  "Sustainable Development",
] as const;

export const PAYMENT_METHODS = ["Bank Transfer", "UPI", "Cheque", "Cash", "DD"] as const;
export const DONATION_STATUSES = ["PENDING", "VERIFIED", "RECEIPT_SENT"] as const;

export type Cause          = (typeof CAUSES)[number];
export type PaymentMethod  = (typeof PAYMENT_METHODS)[number];
export type DonationStatus = (typeof DONATION_STATUSES)[number];
