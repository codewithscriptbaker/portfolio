import type { AppProps } from "next/app";
import { useRouter } from "next/router";

import { Analytics } from "@vercel/analytics/react";
import { DefaultSeo } from "next-seo";
import { ThemeProvider } from "next-themes";
import { AnimatePresence } from "framer-motion";

import { geist, geistMono, newsreader } from "@/fonts";
import MainLayout from "@/layout/main-layout";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { useClickTracking } from "@/utility/analytics";
import "@/styles/globals.css";
import "@/styles/site.css";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  useClickTracking();
  return (
    <>
      <style jsx global>{`
        :root {
          --font-sans: ${geist.style.fontFamily};
          --font-serif: ${newsreader.style.fontFamily};
          --font-mono: ${geistMono.style.fontFamily};
        }
      `}</style>
      <DefaultSeo
        defaultTitle={`${siteMetadata.companyName} | ${siteMetadata.tagline}`}
        description={siteMetadata.description}
        openGraph={{
          type: "website",
          locale: siteMetadata.locale,
          url: siteMetadata.siteUrl,
          siteName: siteMetadata.siteName,
          images: [
            {
              url: `${siteMetadata.siteUrl}${siteMetadata.twitterImage}`,
              width: 1024,
              height: 575,
              alt: `${siteMetadata.companyName} — AI & web development studio`,
            },
          ],
        }}
        twitter={{
          ...(siteMetadata.twitterHandle && {
            site: siteMetadata.twitterHandle,
          }),
          cardType: "summary_large_image",
        }}
      />
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem={false}
        value={{ light: "light", dark: "dark" }}
      >
        <MainLayout>
          <AnimatePresence mode="wait" initial={false}>
            <Component key={router.pathname} {...pageProps} />
          </AnimatePresence>
        </MainLayout>
      </ThemeProvider>
      <Analytics />
    </>
  );
}
