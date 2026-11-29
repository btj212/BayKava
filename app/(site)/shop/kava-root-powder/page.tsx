import ShopPage from "@/components/ledger/pages/Shop";
import { JsonLd } from "@/components/aeo/ui";
import { shopGraph } from "@/lib/aeo/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("shop");

export default function Page() {
  return (
    <>
      <JsonLd data={shopGraph()} />
      <ShopPage />
    </>
  );
}
