"use client";

import { useEffect, useState } from "react";

// The page is exported at build time, so the year is refreshed in the browser.
export default function CurrentYear({ buildYear }: { buildYear: number }) {
  const [year, setYear] = useState(buildYear);

  useEffect(() => setYear(new Date().getFullYear()), []);

  return <>{year}</>;
}
