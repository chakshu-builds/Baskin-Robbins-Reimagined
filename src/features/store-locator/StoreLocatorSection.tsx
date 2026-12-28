"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Crosshair,
  ExternalLink,
  MapPin,
  Search,
  X,
} from "lucide-react";
import {
  directions,
  lookup,
  officialLocator,
  stores as allStores,
  type Point,
} from "@/data/locator";
import { type OutletWithDistance } from "@/features/store-locator/LocatorMap";

const LazyLocatorMap = dynamic(
  () =>
    import("@/features/store-locator/LocatorMap").then(
      (mod) => mod.LocatorMap
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-[26px] bg-[#EFE6D8] font-sans text-sm font-semibold text-[#071638]/70">
        Loading interactive map…
      </div>
    ),
  }
);

/**
 * Section 09 — Interactive Store Locator ("Happiness around the corner.").
 * Warm ivory canvas, 42/58 desktop split, client-only lazy Leaflet map,
 * search by city/locality/alias/PIN, explicit-click geolocation, and mobile bottom sheet.
 */
export function StoreLocatorSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mountedRef = useRef(true);
  const geoReqIdRef = useRef(0);

  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [queryInput, setQueryInput] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [userOrigin, setUserOrigin] = useState<Point | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>("cp");

  const [geoState, setGeoState] = useState<
    "idle" | "locating" | "ready" | "error"
  >("idle");
  const [geoMessage, setGeoMessage] = useState<string | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Lazy-load Leaflet map only when #store-locator approaches viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoadMap) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  const results: OutletWithDistance[] = useMemo(
    () => lookup(appliedQuery, userOrigin ?? undefined),
    [appliedQuery, userOrigin]
  );

  // Keep selectedId synchronized with filtered results; clear stale selection on 0 matches
  const effectiveSelectedId = useMemo(() => {
    if (results.length === 0) return null;
    if (selectedId && results.some((r) => r.id === selectedId)) {
      return selectedId;
    }
    return results[0].id;
  }, [results, selectedId]);

  const selectedStore = useMemo(
    () => results.find((r) => r.id === effectiveSelectedId) ?? null,
    [results, effectiveSelectedId]
  );

  const isFarAway =
    userOrigin !== null &&
    results.length > 0 &&
    (results[0].distanceKm ?? 0) > 35;

  const handleSearchChange = (val: string) => {
    setQueryInput(val);
    setAppliedQuery(val);
    const next = lookup(val, userOrigin ?? undefined);
    setSelectedId(next.length > 0 ? next[0].id : null);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(queryInput);
    const next = lookup(queryInput, userOrigin ?? undefined);
    setSelectedId(next.length > 0 ? next[0].id : null);
  };

  const handleClearSearch = () => {
    setQueryInput("");
    setAppliedQuery("");
    const next = lookup("", userOrigin ?? undefined);
    setSelectedId(next.length > 0 ? next[0].id : "cp");
  };

  const handleUseLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoState("error");
      setGeoMessage(
        "Geolocation is not supported by your browser. Search by city, locality, or PIN."
      );
      return;
    }

    const reqId = ++geoReqIdRef.current;
    setGeoState("locating");
    setGeoMessage("Finding your approximate position…");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (!mountedRef.current || geoReqIdRef.current !== reqId) return;
        const origin: Point = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setUserOrigin(origin);
        setQueryInput("");
        setAppliedQuery("");
        const ranked = lookup("", origin);
        setSelectedId(ranked[0]?.id ?? "cp");
        setGeoState("ready");
        setGeoMessage(null);
      },
      (err) => {
        if (!mountedRef.current || geoReqIdRef.current !== reqId) return;
        setGeoState("error");
        if (err.code === 1) {
          setGeoMessage(
            "Location permission was denied. You can still search by city, locality, or PIN."
          );
        } else if (err.code === 3) {
          setGeoMessage(
            "Location request timed out. Try again or search by city, locality, or PIN."
          );
        } else {
          setGeoMessage(
            "Your location is currently unavailable. Search by city, locality, or PIN."
          );
        }
      },
      { timeout: 8000, maximumAge: 60000, enableHighAccuracy: false }
    );
  };

  const handleClearLocation = () => {
    geoReqIdRef.current++;
    setUserOrigin(null);
    setGeoState("idle");
    setGeoMessage(null);
    const next = lookup(appliedQuery);
    setSelectedId(next.length > 0 ? next[0].id : null);
  };

  const renderBranchDetails = (compact = false) => {
    if (!selectedStore) {
      return (
        <div className="rounded-[20px] bg-white/85 p-5 shadow-[0_8px_24px_rgba(7,22,56,0.06)]">
          <p className="font-display text-[19px] font-bold text-[#071638]">
            No featured stores matched &ldquo;{appliedQuery.trim()}&rdquo;
          </p>
          <p className="mt-1.5 font-sans text-sm font-medium text-[#071638]/75">
            Try searching New Delhi, Connaught Place, Pandara, Saket, Kalkaji,
            or a PIN code (110001, 110003, 110017, or 110019).
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleClearSearch}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-[#071638] px-5 font-sans text-sm font-bold text-white transition-colors hover:bg-[#142758] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2"
            >
              Clear search
            </button>
            <a
              href={officialLocator}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-sm font-bold text-[#FF087A] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2"
            >
              <span>Find stores across India</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-start gap-4">
        {/* Cone Icon Badge (replaces invented storefront photo) */}
        <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-[18px] bg-[#FFE8F1] shadow-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/locator/pin-selected.svg"
            alt=""
            width={34}
            height={44}
            className="h-11 w-auto"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[22px] font-bold leading-tight text-[#071638] sm:text-[24px]">
            {selectedStore.name}
          </h3>
          <p className="mt-1 font-sans text-[14px] font-medium leading-snug text-[#071638]/80 sm:text-[15px]">
            {selectedStore.address}
          </p>
          <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#071638]/60">
            PIN {selectedStore.pin}
            {selectedStore.distanceKm !== null && (
              <span className="ml-2 normal-case tracking-normal text-[#FF087A]">
                · ~{selectedStore.distanceKm.toFixed(1)} km away (approx.
                straight-line)
              </span>
            )}
          </p>

          <div className={`mt-3.5 flex flex-wrap items-center gap-3 ${compact ? "mt-3" : ""}`}>
            <a
              href={directions(selectedStore)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#071638] px-5 font-sans text-[14px] font-bold text-white transition-[transform,background-color] duration-250 hover:scale-[1.02] hover:bg-[#142758] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 active:scale-[0.97]"
            >
              <span>Get directions</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  };

  const renderStoreList = () => {
    if (results.length === 0) return null;
    return (
      <div className="mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#071638]/65">
          <span>
            {results.length === allStores.length
              ? "4 featured stores in New Delhi"
              : `${results.length} of 4 featured stores in New Delhi`}
          </span>
          <a
            href={officialLocator}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-[#FF087A] hover:underline focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2"
          >
            <span>Find stores across India</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {results.map((store) => {
            const isSelected = store.id === effectiveSelectedId;
            return (
              <li key={store.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(store.id)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 ${
                    isSelected
                      ? "border-[#FF087A]/45 bg-[#FFEBF3] text-[#071638]"
                      : "border-[#071638]/10 bg-white/75 text-[#071638] hover:bg-white"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <MapPin
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-[#FF087A]" : "text-[#071638]/45"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate font-sans text-sm font-bold">
                      {store.name}
                    </span>
                  </span>

                  <span className="shrink-0 font-sans text-xs font-semibold text-[#071638]/60">
                    {store.distanceKm !== null
                      ? `~${store.distanceKm.toFixed(1)} km`
                      : store.pin}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  return (
    <section
      id="store-locator"
      ref={sectionRef}
      aria-labelledby="store-locator-heading"
      className="relative isolate w-full overflow-x-clip bg-[#FFF9F2] text-[#071638]"
    >
      {/* Polite Status Announcements */}
      <div className="sr-only" aria-live="polite">
        {results.length === 0
          ? `No featured stores matched ${appliedQuery}.`
          : `${results.length} featured stores shown. Selected: ${
              selectedStore?.name ?? "none"
            }.`}
        {geoMessage ? ` ${geoMessage}` : ""}
      </div>

      <div className="mx-auto w-full max-w-[1380px] px-5 pt-10 pb-16 sm:px-[5vw] sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[42fr_58fr] lg:gap-12">
          {/* === LEFT COLUMN: Heading, Search, Geolocation, Selected Store & List === */}
          <div>
            <div className="inline-flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-[#071638] sm:text-[13px]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-8 rounded-full bg-[#FF087A]"
              />
              <span>STORE LOCATOR</span>
            </div>

            <h2
              id="store-locator-heading"
              className="mt-3 font-hero text-[clamp(38px,5vw,66px)] font-normal leading-[0.94] tracking-[-0.02em] text-[#071638]"
            >
              <span className="block">Happiness</span>
              <span className="relative inline-block pb-2.5 font-script text-[1.08em] font-bold text-[#FF087A]">
                around the corner.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 20"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute bottom-0 left-[2%] h-3 w-[94%]"
                >
                  <path
                    d="M4 15C78 6 184 4 274 11"
                    stroke="#FF087A"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            {/* Search Pill Form */}
            <form
              role="search"
              onSubmit={handleSearchSubmit}
              className="mt-6 flex items-center gap-2 rounded-full border-2 border-[#071638] bg-white p-1.5 pl-4 shadow-[0_8px_20px_rgba(7,22,56,0.06)] focus-within:border-[#FF087A] focus-within:ring-4 focus-within:ring-[#FF087A]/15"
            >
              <Search
                className="h-4 w-4 shrink-0 text-[#071638]/55"
                aria-hidden="true"
              />
              <label htmlFor="store-locator-search" className="sr-only">
                Enter city, locality, or PIN code
              </label>
              <input
                id="store-locator-search"
                type="text"
                value={queryInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Enter city or PIN code"
                className="min-w-0 flex-1 bg-transparent font-sans text-[15px] font-medium text-[#071638] placeholder:text-[#071638]/45 focus:outline-none"
              />
              {queryInput && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#071638]/60 hover:bg-[#071638]/10 hover:text-[#071638] focus-visible:outline-2 focus-visible:outline-[#FF087A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="submit"
                aria-label="Search stores"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#071638] text-white transition-colors hover:bg-[#142758] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </form>

            {/* Geolocation Controls */}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleUseLocation}
                disabled={geoState === "locating"}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-2 font-sans text-[14px] font-bold text-[#071638] transition-colors hover:text-[#FF087A] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 disabled:opacity-60"
              >
                <Crosshair className="h-4 w-4" aria-hidden="true" />
                <span>
                  {geoState === "locating"
                    ? "Locating…"
                    : "Use my location"}
                </span>
              </button>

              {userOrigin && (
                <button
                  type="button"
                  onClick={handleClearLocation}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full bg-[#071638]/8 px-3.5 font-sans text-xs font-bold text-[#071638] transition-colors hover:bg-[#071638]/15 focus-visible:outline-2 focus-visible:outline-[#FF087A]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear location</span>
                </button>
              )}
            </div>

            {geoMessage && (
              <p
                role="status"
                className="mt-1.5 font-sans text-xs font-semibold text-[#FF087A]"
              >
                {geoMessage}
              </p>
            )}

            {isFarAway && (
              <p className="mt-2 rounded-xl bg-[#FFEBF3] px-3.5 py-2.5 font-sans text-xs font-semibold text-[#071638]">
                These featured stores are in New Delhi (nearest listed is ~
                {results[0].distanceKm?.toFixed(0)} km away).{" "}
                <a
                  href={officialLocator}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#FF087A] underline"
                >
                  Find stores across India
                </a>
                .
              </p>
            )}

            <p className="mt-1.5 font-sans text-[11px] font-medium text-[#071638]/55">
              Map tiles may reveal the viewed area to the map provider.
            </p>

            {/* Desktop Details & Accessible Store List */}
            <div className="hidden lg:block">
              <hr className="my-5 border-[#071638]/12" />
              {renderBranchDetails()}
              {renderStoreList()}
            </div>
          </div>

          {/* === RIGHT COLUMN: Map + Mobile Section-Anchored Bottom Sheet === */}
          <div className="relative">
            <div className="h-[340px] w-full sm:h-[380px] lg:h-[clamp(420px,42vw,660px)]">
              {shouldLoadMap ? (
                <LazyLocatorMap
                  stores={results}
                  selectedId={effectiveSelectedId}
                  userOrigin={userOrigin}
                  onSelectStore={(id) => setSelectedId(id)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-[26px] bg-[#EFE6D8] font-sans text-sm font-semibold text-[#071638]/70">
                  Map prepares as you scroll…
                </div>
              )}
            </div>

            {/* Mobile/Tablet Section-Anchored Bottom Sheet (does not cover quiz) */}
            <div className="mt-4 rounded-[24px] bg-white p-4 shadow-[0_14px_34px_rgba(7,22,56,0.1)] lg:hidden">
              <div className="flex items-center justify-between gap-2 pb-3">
                <span className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#FF087A]">
                  {selectedStore ? "Selected Store" : "Store Results"}
                </span>
                <button
                  type="button"
                  aria-expanded={mobileSheetOpen}
                  onClick={() => setMobileSheetOpen((prev) => !prev)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#FFF5E7] px-4 font-sans text-xs font-bold text-[#071638] focus-visible:outline-2 focus-visible:outline-[#FF087A]"
                >
                  <span>{mobileSheetOpen ? "Hide stores" : "Show stores"}</span>
                  {mobileSheetOpen ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {renderBranchDetails(true)}

              {mobileSheetOpen && (
                <div className="mt-3 border-t border-[#071638]/10 pt-2">
                  {renderStoreList()}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
