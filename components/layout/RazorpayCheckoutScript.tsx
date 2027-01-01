"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * Razorpay checkout, loaded as before on every page except /hub. People open the hub from a QR code on a weak
 * connection and can't pay there; /signup also loads the script itself when it is missing.
 */
export function RazorpayCheckoutScript() {
  if (usePathname() === "/hub") return null;
  return <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />;
}
