"use client";

import { FormEvent } from "react";

export default function ContactForm() {
  const submit = (event: FormEvent) => {
    event.preventDefault();
  };

  return (
    <form className="grid gap-4" onSubmit={submit}>
      <input className="field" placeholder="Your Name" aria-label="Your Name" />
      <input className="field" placeholder="Email Address" aria-label="Email Address" type="email" />
      <input className="field" placeholder="Subject" aria-label="Subject" />
      <textarea className="field min-h-36 resize-none" placeholder="Your Message" aria-label="Your Message" />
      <button className="btn btn-primary justify-center" type="submit">Send Message</button>
    </form>
  );
}
