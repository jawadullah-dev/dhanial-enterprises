"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

interface HeroSearchProps {
  areas: string[];
}

export function HeroSearch({ areas }: HeroSearchProps) {
  const router = useRouter();
  const [purpose, setPurpose] = React.useState<"sale" | "rent" | "wanted">("sale");
  const [type, setType] = React.useState<string>("all");
  const [area, setArea] = React.useState<string>("all");
  const [budget, setBudget] = React.useState<string>("all");
  const [installment, setInstallment] = React.useState<boolean>(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("purpose", purpose);
    if (type !== "all") params.set("type", type);
    if (area !== "all") params.set("area", area);
    if (budget !== "all") params.set("budget", budget);
    if (installment) params.set("installment", "1");
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-[#DCE5EE] bg-white p-4 sm:p-5 text-[#0B1B2B] shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          value={purpose}
          onValueChange={(v) => setPurpose(v as "sale" | "rent" | "wanted")}
        >
          <TabsList>
            <TabsTrigger value="sale">Buy</TabsTrigger>
            <TabsTrigger value="rent">Rent</TabsTrigger>
            <TabsTrigger value="wanted">Wanted</TabsTrigger>
          </TabsList>
        </Tabs>
        <span className="text-xs font-medium text-[#5A6B7D]">
          Filter verified inventory
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#5A6B7D]">
            Property Type
          </label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger aria-label="Property Type">
              <SelectValue placeholder="All types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="commercial-plot">Commercial Plot</SelectItem>
              <SelectItem value="plot">Residential Plot</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="house">House</SelectItem>
              <SelectItem value="plaza/shop">Plaza / Shop</SelectItem>
              <SelectItem value="land">Commercial Land</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#5A6B7D]">
            Area / Project
          </label>
          <Select value={area} onValueChange={setArea}>
            <SelectTrigger aria-label="Area or Project">
              <SelectValue placeholder="All areas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All areas</SelectItem>
              {areas.map((a) => (
                <SelectItem key={a} value={a}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#5A6B7D]">
            Budget
          </label>
          <Select value={budget} onValueChange={setBudget}>
            <SelectTrigger aria-label="Budget">
              <SelectValue placeholder="Any budget" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any budget</SelectItem>
              {purpose === "rent" ? (
                <>
                  <SelectItem value="rent-under-120k">
                    Up to PKR 120,000 / mo
                  </SelectItem>
                  <SelectItem value="rent-120k-200k">
                    PKR 120,000 – 200,000 / mo
                  </SelectItem>
                </>
              ) : (
                <>
                  <SelectItem value="under-4cr">Up to PKR 4 Crore</SelectItem>
                  <SelectItem value="4cr-8cr">PKR 4 – 8 Crore</SelectItem>
                  <SelectItem value="above-8cr">Above PKR 8 Crore</SelectItem>
                </>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-center gap-2.5 text-sm font-medium text-[#0B1B2B] cursor-pointer select-none">
          <Checkbox
            checked={installment}
            onCheckedChange={(checked) => setInstallment(Boolean(checked))}
          />
          <span>Installment plan available</span>
        </label>

        <Button type="submit" className="w-full sm:w-auto sm:min-w-[160px]">
          <Search className="h-4 w-4" />
          <span>Search Listings</span>
        </Button>
      </div>
    </form>
  );
}
