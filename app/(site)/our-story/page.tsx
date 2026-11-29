import StoryPage from "@/components/ledger/pages/Story";
import { fijiFarmJsonLd } from "@/lib/fiji-farm";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("story");

export default function Page() {
  const jsonLd = JSON.stringify(fijiFarmJsonLd()).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <StoryPage />
    </>
  );
}
