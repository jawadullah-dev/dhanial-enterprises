"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  ACTIVE_LISTINGS,
  PROPERTY_TYPE_LABELS,
  type Listing,
  type PropertyType,
} from "@/data/listings";
import { SITE } from "@/lib/site";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ListingCard } from "@/components/listing-card";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

const BUDGET_PRESETS_SALE = [
  { value: "all", label: "Any budget" },
  { value: "under-4cr", label: "Up to PKR 4 Crore" },
  { value: "4cr-8cr", label: "PKR 4 – 8 Crore" },
  { value: "above-8cr", label: "Above PKR 8 Crore" },
];

const BUDGET_PRESETS_RENT = [
  { value: "all", label: "Any rent" },
  { value: "rent-under-120k", label: "Up to PKR 120,000 / mo" },
  { value: "rent-120k-200k", label: "PKR 120,000 – 200,000 / mo" },
];

function matchesBudget(listing: Listing, budget: string): boolean {
  if (!budget || budget === "all") return true;
  if (listing.pricePKR === null) return false;
  switch (budget) {
    case "under-4cr":
      return listing.priceKind === "total" && listing.pricePKR <= 40000000;
    case "4cr-8cr":
      return (
        listing.priceKind === "total" &&
        listing.pricePKR > 40000000 &&
        listing.pricePKR <= 80000000
      );
    case "above-8cr":
      return listing.priceKind === "total" && listing.pricePKR > 80000000;
    case "rent-under-120k":
      return listing.priceKind === "rent-month" && listing.pricePKR <= 120000;
    case "rent-120k-200k":
      return (
        listing.priceKind === "rent-month" &&
        listing.pricePKR > 120000 &&
        listing.pricePKR <= 200000
      );
    default:
      return true;
  }
}

export function PropertiesBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  const purpose = searchParams.get("purpose") || "all";
  const type = searchParams.get("type") || "all";
  const area = searchParams.get("area") || "all";
  const budget = searchParams.get("budget") || "all";
  const installment = searchParams.get("installment") === "1";
  const q = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "newest";

  const [searchInput, setSearchInput] = React.useState(q);

  const updateParams = React.useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([k, v]) => {
        if (!v || v === "all") {
          next.delete(k);
        } else {
          next.set(k, v);
        }
      });
      const qs = next.toString();
      router.replace(qs ? `/properties?${qs}` : "/properties", {
        scroll: false,
      });
    },
    [router, searchParams]
  );

  // Counts derived from ACTIVE_LISTINGS
  const purposeCounts = React.useMemo(() => {
    return {
      all: ACTIVE_LISTINGS.length,
      sale: ACTIVE_LISTINGS.filter((l) => l.purpose === "sale").length,
      rent: ACTIVE_LISTINGS.filter((l) => l.purpose === "rent").length,
      wanted: ACTIVE_LISTINGS.filter((l) => l.purpose === "wanted").length,
    };
  }, []);

  const areaOptions = React.useMemo(() => {
    const map = new Map<string, number>();
    ACTIVE_LISTINGS.forEach((l) => {
      if (purpose !== "all" && l.purpose !== purpose) return;
      map.set(l.areaGroup, (map.get(l.areaGroup) ?? 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [purpose]);

  const typeOptions = React.useMemo(() => {
    const map = new Map<PropertyType, number>();
    ACTIVE_LISTINGS.forEach((l) => {
      if (purpose !== "all" && l.purpose !== purpose) return;
      map.set(l.propertyType, (map.get(l.propertyType) ?? 0) + 1);
    });
    return Array.from(map.entries());
  }, [purpose]);

  const filteredListings = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = ACTIVE_LISTINGS.filter((l) => {
      if (purpose !== "all" && l.purpose !== purpose) return false;
      if (type !== "all" && l.propertyType !== type) return false;
      if (area !== "all" && l.areaGroup !== area) return false;
      if (installment && !l.flags.installment) return false;
      if (!matchesBudget(l, budget)) return false;
      if (query) {
        const haystack = [
          l.title,
          l.location,
          l.areaGroup,
          l.priceLabel,
          ...l.features,
          ...l.landmarks,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => {
        if (a.pricePKR === null && b.pricePKR === null) return 0;
        if (a.pricePKR === null) return 1;
        if (b.pricePKR === null) return -1;
        return a.pricePKR - b.pricePKR;
      });
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => {
        if (a.pricePKR === null && b.pricePKR === null) return 0;
        if (a.pricePKR === null) return 1;
        if (b.pricePKR === null) return -1;
        return b.pricePKR - a.pricePKR;
      });
    }
    return [...list].sort((a, b) => b.postedISO.localeCompare(a.postedISO));
  }, [purpose, type, area, installment, budget, q, sort]);

  const hasActiveFilters =
    purpose !== "all" ||
    type !== "all" ||
    area !== "all" ||
    budget !== "all" ||
    installment ||
    q.trim().length > 0;

  const budgetPresets =
    purpose === "rent" ? BUDGET_PRESETS_RENT : BUDGET_PRESETS_SALE;

  function clearAll() {
    setSearchInput("");
    router.replace("/properties", { scroll: false });
  }

  const filterControls = (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#5A6B7D]">
            Property Type
          </label>
          <Select
            value={type}
            onValueChange={(v) => updateParams({ type: v })}
          >
            <SelectTrigger aria-label="Filter by property type">
              <SelectValue placeholder="All types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              {typeOptions.map(([t, count]) => (
                <SelectItem key={t} value={t}>
                  {PROPERTY_TYPE_LABELS[t]} ({count})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#5A6B7D]">
            Area / Project
          </label>
          <Select
            value={area}
            onValueChange={(v) => updateParams({ area: v })}
          >
            <SelectTrigger aria-label="Filter by area">
              <SelectValue placeholder="All areas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All areas</SelectItem>
              {areaOptions.map(([a, count]) => (
                <SelectItem key={a} value={a}>
                  {a} ({count})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#5A6B7D]">
            Budget
          </label>
          <Select
            value={budget}
            onValueChange={(v) => updateParams({ budget: v })}
          >
            <SelectTrigger aria-label="Filter by budget">
              <SelectValue placeholder="Any budget" />
            </SelectTrigger>
            <SelectContent>
              {budgetPresets.map((b) => (
                <SelectItem key={b.value} value={b.value}>
                  {b.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#5A6B7D]">
            Sort By
          </label>
          <Select
            value={sort}
            onValueChange={(v) => updateParams({ sort: v === "newest" ? null : v })}
          >
            <SelectTrigger aria-label="Sort listings">
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2.5 text-sm font-medium text-[#0B1B2B] cursor-pointer select-none">
            <Checkbox
              checked={installment}
              onCheckedChange={(checked) =>
                updateParams({ installment: checked ? "1" : null })
              }
            />
            <span>Installment plan available</span>
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E6FD9] hover:underline cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Clear all filters
            </button>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateParams({ q: searchInput.trim() || null });
          }}
          className="flex w-full sm:w-72 gap-2"
        >
          <Input
            type="search"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              if (e.target.value === "") updateParams({ q: null });
            }}
            placeholder="Search area, sector, keyword..."
            aria-label="Search listings"
          />
          <Button type="submit" variant="outline" size="icon" aria-label="Run search">
            <Search className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Purpose Tabs + Mobile Filter Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          value={purpose}
          onValueChange={(v) =>
            updateParams({ purpose: v === "all" ? null : v, budget: null })
          }
        >
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="all">All ({purposeCounts.all})</TabsTrigger>
            <TabsTrigger value="sale">Buy ({purposeCounts.sale})</TabsTrigger>
            <TabsTrigger value="rent">Rent ({purposeCounts.rent})</TabsTrigger>
            <TabsTrigger value="wanted">
              Wanted ({purposeCounts.wanted})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-3">
          <p className="text-sm font-medium text-[#5A6B7D] tabular-nums">
            Showing{" "}
            <span className="font-semibold text-[#0B1B2B]">
              {filteredListings.length}
            </span>{" "}
            {filteredListings.length === 1 ? "listing" : "listings"}
          </p>

          <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="lg:hidden">
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom">
              <SheetHeader className="mb-4">
                <SheetTitle>Filter Properties</SheetTitle>
              </SheetHeader>
              {filterControls}
              <Button
                className="mt-5 w-full"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Show {filteredListings.length} results
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Desktop Top Filter Bar */}
      <div className="hidden lg:block rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-5">
        {filterControls}
      </div>

      {/* Results Grid or Empty State */}
      {filteredListings.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-8 sm:p-12 text-center">
          <h2 className="font-serif text-xl font-semibold text-[#0B1B2B]">
            No listings match these exact filters
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5A6B7D]">
            Inventory updates frequently. Message {SITE.representative} on
            WhatsApp with your preferred sector and budget for current off-market
            or newly listed options.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="whatsapp" asChild>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp {SITE.representative}</span>
              </a>
            </Button>
            <Button variant="outline" onClick={clearAll}>
              Reset filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
