import CartPage from "@/components/ledger/pages/Cart";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("cart");

export default function Page() {
  return <CartPage />;
}
