import mongoose, { Schema, Document, Model } from "mongoose";
import {
  CAUSES, PAYMENT_METHODS, DONATION_STATUSES,
  type Cause, type PaymentMethod, type DonationStatus,
} from "@/lib/donationConstants";

export { CAUSES, PAYMENT_METHODS, DONATION_STATUSES };
export type { Cause, PaymentMethod, DonationStatus };

export interface IDonation extends Document {
  donorName:        string;
  donorEmail:       string;
  donorPhone?:      string;
  amount:           number;
  cause:            Cause;
  paymentMethod:    PaymentMethod;
  referenceNumber?: string;
  donationDate:     Date;
  notes?:           string;
  status:           DonationStatus;
  submittedByDonor: boolean;
  createdAt:        Date;
  updatedAt:        Date;
}

const DonationSchema = new Schema<IDonation>(
  {
    donorName:        { type: String, required: true },
    donorEmail:       { type: String, required: true },
    donorPhone:       { type: String },
    amount:           { type: Number, required: true, min: 1 },
    cause:            { type: String, required: true, enum: CAUSES },
    paymentMethod:    { type: String, required: true, enum: PAYMENT_METHODS },
    referenceNumber:  { type: String },
    donationDate:     { type: Date, required: true },
    notes:            { type: String },
    status:           { type: String, enum: DONATION_STATUSES, default: "PENDING" },
    submittedByDonor: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const DonationModel: Model<IDonation> =
  mongoose.models.Donation ||
  mongoose.model<IDonation>("Donation", DonationSchema);

export default DonationModel;
