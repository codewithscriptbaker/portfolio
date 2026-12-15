import { useEffect } from "react";
import { useRouter } from "next/router";

/** Legacy /about → home about section. */
export default function AboutRedirect() {
  const router = useRouter();
  useEffect(() => {
    void router.replace("/#about");
  }, [router]);
  return null;
}
