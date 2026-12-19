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

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Please enter your phone or WhatsApp number"),
  subject: z.string().min(2, "Please enter a brief topic"),
  message: z.string().min(5, "Please enter your message"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  function onSubmit(data: ContactFormValues) {
    const text = [
      `Assalam o Alaikum, enquiry from Dhanial Enterprises website:`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Topic: ${data.subject}`,
      `Message: ${data.message}`,
    ].join("\n");
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl border border-[#DCE5EE] bg-white p-6 space-y-4"
    >
      <h2 className="font-serif text-xl font-semibold text-[#0B1B2B]">
        Send a Quick Enquiry
      </h2>
      <p className="text-xs text-[#5A6B7D]">
        Your message opens directly in WhatsApp with our Sector J office.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
            Name *
          </label>
          <Input placeholder="Your name" {...register("name")} />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
            Phone / WhatsApp *
          </label>
          <Input placeholder="03xx-xxxxxxx" {...register("phone")} />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
          Subject *
        </label>
        <Input
          placeholder="e.g. Askari Heights 4 apartment, Margalla Enclave plot"
          {...register("subject")}
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#0B1B2B]">
          Message *
        </label>
        <Textarea
          placeholder="Share your budget, preferred sector, or question..."
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" variant="whatsapp" size="lg" className="w-full sm:w-auto">
        <WhatsAppIcon className="h-5 w-5" />
        <span>Send on WhatsApp</span>
      </Button>
    </form>
  );
}
