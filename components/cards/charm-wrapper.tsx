// components/ClientWrapper.tsx
"use client";

import dynamic from "next/dynamic";

// Now we can use dynamic with ssr: false in a client component
const CharmBot = dynamic(() => import("@/components/cards/charmbot"), {
  ssr: false,
});

export default function ClientWrapper() {
  return <CharmBot />;
}
