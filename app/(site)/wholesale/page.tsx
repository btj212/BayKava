import WholesalePage from "@/components/ledger/pages/Wholesale";
import { JsonLd } from "@/components/aeo/ui";
import { wholesaleGraph } from "@/lib/aeo/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("wholesale");

export default function Page() {
  return (
    <>
      <JsonLd data={wholesaleGraph()} />
      <WholesalePage />
    </>
  );
}
