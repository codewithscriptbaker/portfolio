import { NextSeo } from "next-seo";

import DemoShell from "@/components/demos/demo-shell";
import HelixDemo from "@/components/demos/helix-demo";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function HelixDemoPage() {
  return (
    <>
      <NextSeo
        title={`Helix interactive demo | ${siteMetadata.companyName}`}
        description="Try a simulated Helix workspace — chat with project documents and see source citations. No backend required."
        canonical={`${siteMetadata.siteUrl}/demo/helix`}
      />
      <DemoShell
        productName="Helix"
        title="Interactive demo"
        description="Ask questions over sample project files. Answers stream in with citations — simulated RAG, same UX as the self-hosted product."
      >
        <HelixDemo />
      </DemoShell>
    </>
  );
}
