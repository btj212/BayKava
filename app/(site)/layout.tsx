import { CartProvider } from "@/components/CartProvider";
import Shell from "@/components/ledger/Shell";
import { archivo, plexMono } from "../fonts";
import { youngSerif } from "./fonts";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <div className={`${archivo.variable} ${plexMono.variable} ${youngSerif.variable}`}>
      <CartProvider>
        <Shell>{children}</Shell>
      </CartProvider>
    </div>
  );
}
