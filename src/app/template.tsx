"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { clearVeil } from "@/lib/navigate";

/** Re-mounts on every navigation: fades the new experience in and lifts the transition veil. */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const segment = pathname.split("/")[1] ?? "";
  const enter = ["ayanokoji", "megumi", "aizen", "maki"].includes(segment) ? segment : "gateway";

  useEffect(() => {
    clearVeil();
  }, []);

  return (
    <div className="page-enter" data-enter={enter}>
      {children}
    </div>
  );
}
