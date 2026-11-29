import { CheckoutSuccess } from "@/components/ledger/pages/Cart";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("checkoutSuccess");

export default function Page() {
  return <CheckoutSuccess />;
}
