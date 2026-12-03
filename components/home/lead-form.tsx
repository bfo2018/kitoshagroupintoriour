"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import type { Category } from "@/types";
import {
  leadFormSchema,
  type LeadFormValues,
} from "@/lib/validations/lead";
import { cn } from "@/lib/utils";

type LeadFormProps = {
  categories: Category[];
};

export function LeadForm({ categories }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      categorySlug: "",
      message: "",
    },
  });

  const onSubmit = async (values: LeadFormValues) => {
    // Supabase + Resend wired in a later phase — mock success for now.
    await new Promise((resolve) => setTimeout(resolve, 650));
    console.info("[enquiry]", values);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-accent/30 bg-accent/10 p-8 text-center"
        role="status"
      >
        <p className="font-display text-2xl text-foreground">
          Enquiry received
        </p>
        <p className="mt-2 text-sm text-muted">
          Our sales team will respond shortly with pricing and next steps.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          Send another
        </Button>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-xl border border-white/10 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent/50 focus:ring-1 focus:ring-accent/40";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input
            {...register("name")}
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
          />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={fieldClass}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone" error={errors.phone?.message}>
          <input
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            className={fieldClass}
          />
        </Field>
        <Field label="Company" error={errors.company?.message}>
          <input
            {...register("company")}
            autoComplete="organization"
            placeholder="Optional"
            className={fieldClass}
          />
        </Field>
      </div>

      <Field label="Category" error={errors.categorySlug?.message}>
        <select {...register("categorySlug")} className={cn(fieldClass, "appearance-none")}>
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.title}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Project details" error={errors.message?.message}>
        <textarea
          {...register("message")}
          rows={4}
          placeholder="Tell us about keys, beds, seats, timeline…"
          className={cn(fieldClass, "resize-y")}
        />
      </Field>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full sm:w-auto"
        data-cursor="magnetic"
      >
        {isSubmitting ? "Sending…" : "Start your project"}
      </Button>
      <p className="text-xs text-muted">
        Prices discussed ex-GST · GST @ 18% applicable
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs uppercase tracking-[0.14em] text-muted">
        {label}
      </span>
      {children}
      {error ? (
        <span className="block text-xs text-copper" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
