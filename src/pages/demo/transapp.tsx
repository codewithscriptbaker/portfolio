import { NextSeo } from "next-seo";

import DemoShell from "@/components/demos/demo-shell";
import TransappDemo from "@/components/demos/transapp-demo";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function TransappDemoPage() {
  return (
    <>
      <NextSeo
        title={`Transapp interactive demo | ${siteMetadata.companyName}`}
        description="Try a simulated Transapp workflow — start a job, watch progress, cancel mid-run, and review history. No backend required."
        canonical={`${siteMetadata.siteUrl}/demo/transapp`}
      />
      <DemoShell
        productName="Transapp"
        title="Interactive demo"
        description="Translate or transcribe a sample file with live job progress and cancel-on-runtime — all simulated in your browser."
      >
        <TransappDemo />
      </DemoShell>
    </>
  );
}
