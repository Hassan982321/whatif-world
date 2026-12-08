"use client";

import Script from "next/script";

export function AdsterraPopunder() {
  return <Script id="adsterra-popunder" src="https://abscloud.org/1/4ddf3400cd2d649995f4ac19c8ff72fa" strategy="beforeInteractive" data-cfasync="false" />;
}

export function AdsterraSocialBar() {
  return <Script id="adsterra-social-bar" src="https://bauval.org/14/3868eb5fe63c549ef5f1f467a224fbb0" strategy="afterInteractive" data-cfasync="false" />;
}

export function AdsterraNativeBanner() {
  return (
    <div className="ad-native mx-auto my-10 w-full max-w-[760px] overflow-hidden rounded-xl border border-white/10 bg-white/[.025] p-3 text-center">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#858ba0]">Advertisement</p>
      <Script id="adsterra-native-banner" src="https://bauval.org/21/1a6d57b81c610aad879c4787e2df6ae1" strategy="afterInteractive" async fetchPriority="high" data-cfasync="false" />
      <div id="container-1a6d57b81c610aad879c4787e2df6ae1" />
    </div>
  );
}

export function AdsterraBanner468() {
  return (
    <div className="my-8 flex min-h-[90px] items-center justify-center overflow-hidden px-3">
      <div className="w-full max-w-[468px] text-center">
        <p className="mb-1 text-[10px] uppercase tracking-[.15em] text-[#858ba0]">Advertisement</p>
        <Script id="adsterra-468-options" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: "window.atOptions = { key: 'f0532aab9f0157d40f38a821bd67d01b', format: 'iframe', height: 60, width: 468, params: {} };" }} />
        <Script id="adsterra-468-script" src="https://bauval.org/22/f0532aab9f0157d40f38a821bd67d01b" strategy="afterInteractive" data-cfasync="false" />
      </div>
    </div>
  );
}

export function AdsterraSideBanner() {
  return (
    <aside className="ad-side-rail" aria-label="Advertisement">
      <p className="mb-2 text-center text-[10px] uppercase tracking-[.15em] text-[#858ba0]">Advertisement</p>
      <Script id="adsterra-160-options" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: "window.atOptions = { key: '68d80573d47ad9747c6fc820b1f8a62f', format: 'iframe', height: 600, width: 160, params: {} };" }} />
      <Script id="adsterra-160-script" src="https://bauval.org/22/68d80573d47ad9747c6fc820b1f8a62f" strategy="afterInteractive" data-cfasync="false" />
    </aside>
  );
}

export function AdsterraSmartlink() {
  return (
    <div className="mx-auto my-12 max-w-[760px] rounded-2xl border border-[#a99aff]/20 bg-[linear-gradient(110deg,rgba(155,135,255,.09),rgba(112,225,239,.05))] p-6 text-center">
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[.17em] text-[#a99aff]">Sponsored</p>
      <p className="mb-4 text-sm text-[#b8bdce]">Discover something new through our sponsor.</p>
      <a href="https://araplhn.org/4/13243ec8585e706bac8b6505a250efe1" target="_blank" rel="sponsored noopener noreferrer" className="secondary-btn">Visit sponsor <span aria-hidden="true">↗</span></a>
    </div>
  );
}
