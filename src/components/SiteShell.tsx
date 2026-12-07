"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Shows the public header and footer everywhere except the admin area
export default function SiteShell({ header, footer, children }: { header: ReactNode; footer: ReactNode; children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      {header}
      <main>{children}</main>
      {footer}
    </>
  );
}
