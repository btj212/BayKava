import HomePage from "@/components/ledger/pages/Home";
import { JsonLd } from "@/components/aeo/ui";
import { homeGraph } from "@/lib/aeo/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("home");

export default function Page() {
  return (
    <>
      <JsonLd data={homeGraph()} />
      <HomePage />
    </>
  );
}
