import { NextSeo } from "next-seo";

import DemoShell from "@/components/demos/demo-shell";
import TransappDemo from "@/components/demos/transapp-demo";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function TransappDemoPage() {
  return (
    <>
      <NextSeo
        title={`Transapp interactive demo | ${siteMetadata.companyName}`}
        description="Try a simulated Transapp workspace — Briefs home, Translate with Active job cancel, Transcribe, and History. No backend required."
        canonical={`${siteMetadata.siteUrl}/demo/transapp`}
      />
      <DemoShell
        productName="Transapp"
        title="Interactive demo"
        description="Same shell as the live product: Home → Translate (Single) with Active job + cancel → result → Transcribe → History. Fully simulated in your browser."
      >
        <TransappDemo />
      </DemoShell>
    </>
  );
}
