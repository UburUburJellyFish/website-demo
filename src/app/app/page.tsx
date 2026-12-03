import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { brand } from "@/content/images";
import { site } from "@/content/site";

const { appLink } = site;
/** Where the QR goes: the App Store once Claire is live there, TestFlight until then, the beta section otherwise. */
const target = site.appStoreUrl ?? site.testflightUrl ?? `/${site.cta.href}`;

export const metadata: Metadata = {
  title: appLink.metaTitle,
  description: appLink.metaDescription,
  // Only a forward, not a page to find in search.
  robots: { index: false, follow: true },
};

// /app: the fixed address in Claire's QR codes. It forwards straight to the App Store or TestFlight (site.appStoreUrl,
// else site.testflightUrl), so printed QR codes never need to change: after the App Store release only appStoreUrl in
// src/content/site.ts changes. A static site has no server redirect, so this is a meta refresh (works without
// JavaScript; React puts the tag in <head>), with a button in case the browser blocks it. Not in the sitemap.
export default function AppLinkPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <Image
        src={brand.starMain.src}
        alt=""
        width={brand.starMain.width}
        height={brand.starMain.height}
        priority
        className="size-28 md:size-36"
      />
      <h1 className="type-display-l mt-8 text-voice-bottom">{appLink.title}</h1>
      <p className="type-body-l mt-4">{appLink.text}</p>
      <a
        href={target}
        className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-voice-bottom px-8 py-4 text-lg font-semibold text-voice-bottom transition-colors duration-150 hover:bg-voice-bottom hover:text-home-star focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-voice-bottom"
      >
        {appLink.label}
        <ArrowUpRight aria-hidden className="size-5" />
      </a>
    </main>
  );
}
