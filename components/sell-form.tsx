"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { buildWhatsAppUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

const sellSchema = z.object({
  submissionType: z.enum(["List a Property for Sale/Rent", "Post a Buyer Requirement"]),
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Please enter a valid phone or WhatsApp number"),
  area: z.string().min(2, "Please enter the DHA phase or project"),
  propertyType: z.string().min(2, "Please enter property type (e.g. Plot, Apartment)"),
  size: z.string().min(1, "Please enter size (e.g. 10 Marla, 1 Kanal)"),
  priceOrBudget: z.string().min(1, "Please enter asking price or budget"),
  notes: z.string().optional(),
});

type SellFormValues = z.infer<typeof sellSchema>;

export function SellForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SellFormValues>({
    resolver: zodResolver(sellSchema),
    defaultValues: {
      submissionType: "List a Property for Sale/Rent",
    },
  });

  function onSubmit(data: SellFormValues) {
    const lines = [
      `Assalam o Alaikum, ${data.submissionType}:`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Area: ${data.area}`,
      `Type: ${data.propertyType}`,
      `Size: ${data.size}`,
      `Demand / Budget: ${data.priceOrBudget}`,
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(lines), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl border border-[#DCE5EE] bg-white p-6 sm:p-8 space-y-5"
    >
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
          Submission Type
        </label>
        <select
          {...register("submissionType")}
          className="flex min-h-[44px] w-full rounded-lg border border-[#DCE5EE] bg-white px-3.5 py-2 text-sm text-[#0B1B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0]"
        >
          <option value="List a Property for Sale/Rent">
            List a Property for Sale / Rent
          </option>
          <option value="Post a Buyer Requirement">
            Post a Buyer Requirement (Wanted)
          </option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
            Your Name *
          </label>
          <Input placeholder="e.g. Tariq Mahmood" {...register("name")} />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
            Phone / WhatsApp *
          </label>
          <Input placeholder="e.g. 0300-1234567" {...register("phone")} />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
            Area / Phase / Project *
          </label>
          <Input
            placeholder="e.g. DHA Phase 5 Sector C, Margalla Enclave"
            {...register("area")}
          />
          {errors.area && (
            <p className="mt-1 text-xs text-red-600">{errors.area.message}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
            Property Type *
          </label>
          <Input
            placeholder="e.g. Commercial Plot, Apartment, House"
            {...register("propertyType")}
          />
          {errors.propertyType && (
            <p className="mt-1 text-xs text-red-600">
              {errors.propertyType.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
            Size *
          </label>
          <Input placeholder="e.g. 8 Marla, 1 Kanal" {...register("size")} />
          {errors.size && (
            <p className="mt-1 text-xs text-red-600">{errors.size.message}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
            Asking Price / Budget (PKR) *
          </label>
          <Input
            placeholder="e.g. PKR 4.30 Crore"
            {...register("priceOrBudget")}
          />
          {errors.priceOrBudget && (
            <p className="mt-1 text-xs text-red-600">
              {errors.priceOrBudget.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
          Additional Details (plot no., corner, possession, installment status)
        </label>
        <Textarea
          placeholder="Share any relevant plot number, street, corner, or payment status..."
          {...register("notes")}
        />
      </div>

      <Button type="submit" variant="whatsapp" size="lg" className="w-full sm:w-auto">
        <WhatsAppIcon className="h-5 w-5" />
        <span>Send Details on WhatsApp</span>
      </Button>
    </form>
  );
}
