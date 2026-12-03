"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/constants";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email(),
  city: z.string().min(2),
  address: z.string().min(5),
  preferredAt: z.string().min(2),
  scope: z.string().min(5),
  website: z.string().max(0).optional().or(z.literal("")),
});

type Values = z.infer<typeof schema>;

export default function BookSiteVisitPage() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      city: "",
      address: "",
      preferredAt: "",
      scope: "",
      website: "",
    },
  });

  const onSubmit = async (values: Values) => {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        message: `SITE VISIT\nAddress: ${values.address}\nWhen: ${values.preferredAt}\nScope: ${values.scope}`,
        timeline: values.preferredAt,
        units: values.scope,
      }),
    });
    if (!res.ok) return;
    trackEvent("site_visit_submit", { city: values.city });
    setDone(true);
  };

  return (
    <main className="bg-bg px-5 py-16 text-text md:px-8 md:py-24">
      <div className="mx-auto max-w-xl">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">
          Site visit
        </p>
        <h1 className="mt-3 font-display text-4xl tracking-tight">
          Book a site visit
        </h1>
        <p className="mt-3 text-sm text-muted">
          Share the location and preferred slot. Our sales team will confirm by
          email — no third-party widgets.
        </p>

        {done ? (
          <div className="mt-10 rounded-2xl border border-border bg-card p-6 text-center">
            <p className="font-display text-2xl">Request sent</p>
            <p className="mt-2 text-sm text-muted">
              We will confirm your visit shortly.
            </p>
            <Button asChild className="mt-6">
              <a
                href={whatsappLink("Hi Kitosha, I just booked a site visit.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        ) : (
          <form
            className="mt-10 space-y-4"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden
              {...register("website")}
            />
            {(
              [
                ["name", "Name", "text"],
                ["phone", "Phone", "tel"],
                ["email", "Email", "email"],
                ["city", "City", "text"],
                ["address", "Address", "text"],
                ["preferredAt", "Preferred date / time", "text"],
              ] as const
            ).map(([name, label, type]) => (
              <label key={name} className="block text-sm">
                <span className="text-muted">{label}</span>
                <input
                  type={type}
                  className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-text"
                  {...register(name)}
                />
                {errors[name] && (
                  <span className="mt-1 block text-xs text-price">
                    Required
                  </span>
                )}
              </label>
            ))}
            <label className="block text-sm">
              <span className="text-muted">Scope</span>
              <textarea
                rows={4}
                className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-text"
                {...register("scope")}
              />
              {errors.scope && (
                <span className="mt-1 block text-xs text-price">Required</span>
              )}
            </label>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Request site visit"}
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
