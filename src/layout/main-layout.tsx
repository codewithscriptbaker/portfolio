import { ReactNode } from "react";

import SiteFooter from "@/components/site/site-footer";
import SiteHeader from "@/components/site/site-header";

export interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout(props: MainLayoutProps) {
  return (
    <div id="top">
      <SiteHeader />
      <main id="main">{props.children}</main>
      <SiteFooter />
    </div>
  );
}
