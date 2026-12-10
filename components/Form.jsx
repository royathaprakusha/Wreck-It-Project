"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { User, MailIcon, ArrowRightIcon, MessageSquare } from "lucide-react";

const Form = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) return;
    setSubmitted(true);
    const text = encodeURIComponent(
      `Halo Wreck It Project, saya ${name} (${email}).\n\n${message}`
    );
    window.open(`https://wa.me/6288803905669?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-y-4">
      <div className="relative flex items-center">
        <label className="sr-only" htmlFor="contact-name">
          Nama Lengkap
        </label>
        <Input
          type="text"
          id="contact-name"
          name="name"
          required
          autoComplete="name"
          placeholder="Nama Lengkap"
          className="h-12 rounded-xl pr-12"
        />
        <User
          className="pointer-events-none absolute right-4 text-muted-foreground"
          size={18}
          aria-hidden="true"
        />
      </div>
      <div className="relative flex items-center">
        <label className="sr-only" htmlFor="contact-email">
          Email
        </label>
        <Input
          type="email"
          id="contact-email"
          name="email"
          required
          autoComplete="email"
          placeholder="Alamat Email"
          className="h-12 rounded-xl pr-12"
        />
        <MailIcon
          className="pointer-events-none absolute right-4 text-muted-foreground"
          size={18}
          aria-hidden="true"
        />
      </div>
      <div className="relative flex items-center">
        <label className="sr-only" htmlFor="contact-message">
          Pesan
        </label>
        <Textarea
          id="contact-message"
          name="message"
          required
          placeholder="Tuliskan kebutuhan instalasi atau pertanyaan Anda..."
          className="min-h-[130px] rounded-xl pr-12"
        />
        <MessageSquare
          className="pointer-events-none absolute right-4 top-4 text-muted-foreground"
          size={18}
          aria-hidden="true"
        />
      </div>
      <Button type="submit" className="min-h-[44px] self-start rounded-full px-6 gap-x-2">
        <span>Kirim Pesan</span>
        <ArrowRightIcon size={18} aria-hidden="true" />
      </Button>
      {submitted && (
        <p role="status" aria-live="polite" className="text-sm text-primary">
          Membuka WhatsApp untuk meneruskan pesan Anda ke tim Wreck It Project.
        </p>
      )}
    </form>
  );
};

export default Form;
