"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, X, Send } from "lucide-react";

const schema = z.object({
  name:    z.string().min(1, "Name is required"),
  email:   z.string().email("Enter a valid email address"),
  phone:   z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setServerError("");
    const res = await fetch("/api/v1/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      reset();
      setSuccess(true);
    } else {
      setServerError("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      {/* ── Success popup ── */}
      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="relative w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl text-center">
            <button
              onClick={() => setSuccess(false)}
              className="absolute right-4 top-4 rounded-full p-1 text-stone-400 hover:bg-stone-100"
            >
              <X className="h-4 w-4" />
            </button>
            <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-emerald-600" />
            <h3 className="font-serif text-2xl font-bold text-stone-950">Message Sent!</h3>
            <p className="mt-3 leading-7 text-stone-600">
              Thank you for reaching out. Our team will review your message and get back to you within 1–2 business days.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="mt-6 w-full rounded-xl bg-emerald-700 py-3 text-sm font-bold text-white hover:bg-emerald-800"
            >
              Done
            </button>
          </div>
        </div>
      )}

      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        {/* Name */}
        <div>
          <input
            {...register("name")}
            className="field"
            placeholder="Your Full Name *"
            autoComplete="name"
          />
          {errors.name && <p className="err">{errors.name.message}</p>}
        </div>

        {/* Email + Phone */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <input
              {...register("email")}
              type="email"
              className="field"
              placeholder="Email Address *"
              autoComplete="email"
            />
            {errors.email && <p className="err">{errors.email.message}</p>}
          </div>
          <input
            {...register("phone")}
            type="tel"
            className="field"
            placeholder="Phone Number (optional)"
            autoComplete="tel"
          />
        </div>

        {/* Subject */}
        <div>
          <input
            {...register("subject")}
            className="field"
            placeholder="Subject *"
          />
          {errors.subject && <p className="err">{errors.subject.message}</p>}
        </div>

        {/* Message */}
        <div>
          <textarea
            {...register("message")}
            rows={5}
            className="field resize-none"
            placeholder="Your Message *"
          />
          {errors.message && <p className="err">{errors.message.message}</p>}
        </div>

        {serverError && (
          <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary justify-center gap-2 disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </button>
      </form>
    </>
  );
}
