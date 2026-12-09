"use client";

import { useEffect } from "react";

function addExternalScript(src: string, id: string, target: HTMLElement = document.body) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.src = src;
  script.async = true;
  script.setAttribute("data-cfasync", "false");
  target.appendChild(script);
}

export function AdsterraPopunder() {
  useEffect(() => {
    addExternalScript("https://abscloud.org/1/4ddf3400cd2d649995f4ac19c8ff72fa", "adsterra-popunder-script", document.head);
  }, []);
  return null;
}

export function AdsterraSocialBar() {
  useEffect(() => {
    addExternalScript("https://bauval.org/14/3868eb5fe63c549ef5f1f467a224fbb0", "adsterra-social-bar-script");
  }, []);
  return null;
}

export function AdsterraNativeBanner() {
  useEffect(() => {
    const wrapper = document.getElementById("adsterra-native-wrapper");
    if (!wrapper || document.getElementById("adsterra-native-script")) return;
    addExternalScript(
      "https://bauval.org/21/1a6d57b81c610aad879c4787e2df6ae1",
      "adsterra-native-script",
      wrapper
    );
  }, []);

  return (
    <div id="adsterra-native-wrapper" className="ad-native mx-auto my-10 w-full max-w-[760px] overflow-hidden rounded-xl border border-white/10 bg-white/[.025] p-3 text-center">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#858ba0]">Advertisement</p>
      <div id="container-1a6d57b81c610aad879c4787e2df6ae1" />
    </div>
  );
}

function loadConfiguredBanner(key: string, height: number, width: number, scriptId: string, src: string, slotId: string) {
  const slot = document.getElementById(slotId);
  if (!slot || document.getElementById(scriptId)) return;
  const options = document.createElement("script");
  options.id = scriptId + "-options";
  options.text = "window.atOptions = { key: '" + key + "', format: 'iframe', height: " + height + ", width: " + width + ", params: {} };";
  document.head.appendChild(options);
  addExternalScript(src, scriptId, slot);
}

export function AdsterraBanner468({ placement = "default" }: { placement?: string }) {
  const safePlacement = placement.replace(/[^a-zA-Z0-9_-]/g, "-");
  const slotId = `adsterra-468-slot-${safePlacement}`;
  const scriptId = `adsterra-468-script-${safePlacement}`;
  useEffect(() => {
    loadConfiguredBanner(
      "f0532aab9f0157d40f38a821bd67d01b",
      60,
      468,
      scriptId,
      "https://bauval.org/22/f0532aab9f0157d40f38a821bd67d01b",
      slotId
    );
  }, [scriptId, slotId]);

  return (
    <div className="my-8 flex min-h-[90px] items-center justify-center overflow-hidden px-3">
      <div className="w-full max-w-[468px] text-center">
        <p className="mb-1 text-[10px] uppercase tracking-[.15em] text-[#858ba0]">Advertisement</p>
        <div id={slotId} className="flex min-h-[60px] items-center justify-center" />
      </div>
    </div>
  );
}

export function AdsterraSideBanner({ placement = "detail" }: { placement?: string }) {
  useEffect(() => {
    loadConfiguredBanner(
      "68d80573d47ad9747c6fc820b1f8a62f",
      600,
      160,
      `adsterra-160-script-${placement}`,
      "https://bauval.org/22/68d80573d47ad9747c6fc820b1f8a62f",
      `adsterra-160-slot-${placement}`
    );
  }, []);

  return (
    <aside className="ad-side-rail" aria-label="Advertisement">
      <p className="mb-2 text-center text-[10px] uppercase tracking-[.15em] text-[#858ba0]">Advertisement</p>
      <div id={`adsterra-160-slot-${placement}`} className="flex min-h-[600px] w-[160px] items-start justify-center" />
    </aside>
  );
}

export function AdsterraSmartlink({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#a99aff]/20 bg-white/[.025] px-3 py-2.5">
        <div className="min-w-0 text-left">
          <p className="text-[9px] font-bold uppercase tracking-[.15em] text-[#a99aff]">Sponsored link</p>
          <p className="truncate text-[11px] text-[#aeb4c7]">Discover something new from our sponsor</p>
        </div>
        <a href="https://araplhn.org/4/13243ec8585e706bac8b6505a250efe1" target="_blank" rel="sponsored noopener noreferrer" className="secondary-btn shrink-0 !px-3 !py-2 text-[11px]">Visit <span aria-hidden="true">↗</span></a>
      </div>
    );
  }
  return (
    <div className="mx-auto my-12 max-w-[760px] rounded-2xl border border-[#a99aff]/20 bg-[linear-gradient(110deg,rgba(155,135,255,.09),rgba(112,225,239,.05))] p-6 text-center">
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[.17em] text-[#a99aff]">Sponsored</p>
      <p className="mb-4 text-sm text-[#b8bdce]">Discover something new through our sponsor.</p>
      <a href="https://araplhn.org/4/13243ec8585e706bac8b6505a250efe1" target="_blank" rel="sponsored noopener noreferrer" className="secondary-btn">Visit sponsor <span aria-hidden="true">↗</span></a>
    </div>
  );
}
