import GuidePage from "@/components/ledger/pages/Guide";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("guide");

export default function Page() {
  return <GuidePage />;
}
