import VisitPage from "@/components/ledger/pages/Visit";
import { JsonLd } from "@/components/aeo/ui";
import { barGraph } from "@/lib/aeo/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("visit");

export default function Page() {
  return (
    <>
      <JsonLd data={barGraph()} />
      <VisitPage />
    </>
  );
}
