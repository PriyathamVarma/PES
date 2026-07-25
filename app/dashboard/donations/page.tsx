import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import DonationModel from "@/lib/models/Donation";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import DonationsClient from "./DonationsClient";

export default async function DonationsPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  await connectDB();

  const docs = await DonationModel.find().sort({ donationDate: -1, createdAt: -1 }).lean();

  const donations = docs.map((d) => ({
    _id:             String(d._id),
    donorName:       d.donorName,
    donorEmail:      d.donorEmail,
    donorPhone:      d.donorPhone ?? "",
    amount:          d.amount,
    cause:           d.cause,
    paymentMethod:   d.paymentMethod,
    referenceNumber: d.referenceNumber ?? "",
    donationDate:    d.donationDate.toISOString(),
    notes:           d.notes ?? "",
    status:          d.status,
    submittedByDonor: d.submittedByDonor,
    createdAt:       d.createdAt.toISOString(),
  }));

  // Summary stats
  const verified      = donations.filter((d) => d.status !== "PENDING");
  const totalVerified = verified.reduce((s, d) => s + d.amount, 0);
  const pending       = donations.filter((d) => d.status === "PENDING").length;

  const now = new Date();
  const thisMonthTotal = verified
    .filter((d) => {
      const dt = new Date(d.donationDate);
      return dt.getFullYear() === now.getFullYear() && dt.getMonth() === now.getMonth();
    })
    .reduce((s, d) => s + d.amount, 0);

  return (
    <div>
      <DashboardTopBar
        title="Donations"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Donations" }]}
      />
      <div className="p-5 sm:p-7">
        <DonationsClient
          initialDonations={donations}
          stats={{ totalVerified, pending, thisMonthTotal, total: donations.length }}
        />
      </div>
    </div>
  );
}

export type DonationType = {
  _id:             string;
  donorName:       string;
  donorEmail:      string;
  donorPhone:      string;
  amount:          number;
  cause:           string;
  paymentMethod:   string;
  referenceNumber: string;
  donationDate:    string;
  notes:           string;
  status:          "PENDING" | "VERIFIED" | "RECEIPT_SENT";
  submittedByDonor: boolean;
  createdAt:       string;
};
