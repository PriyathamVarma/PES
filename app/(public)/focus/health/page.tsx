export const revalidate = 10;
import FocusDetailPage from "@/shared/components/FocusDetailPage";

export const dynamic = "force-dynamic";

export default function HealthPage() {
  return <FocusDetailPage slug="health" />;
}
