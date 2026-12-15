import { useEffect } from "react";
import { useRouter } from "next/router";

/** Legacy /projects → home work section. */
export default function ProjectsRedirect() {
  const router = useRouter();
  useEffect(() => {
    void router.replace("/#work");
  }, [router]);
  return null;
}
