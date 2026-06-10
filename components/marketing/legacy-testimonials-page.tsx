"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { legacyTestimonials } from "@/lib/content/legacy";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function LegacyTestimonialsPage() {
  const [confirmation, setConfirmation] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setConfirmation("Thank you! Your testimonial has been submitted.");
    event.currentTarget.reset();
  };

  return (
    <div className="mx-auto max-w-5xl space-y-12">
      <header className="text-center">
        <h1 className="text-3xl font-semibold text-white">What Our Customers Say</h1>
        <p className="mt-2 text-muted-foreground">See how our services have impacted lives.</p>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        {legacyTestimonials.map((testimonial) => (
          <Card key={testimonial.author} className="flex flex-col items-center text-center">
            <div className="relative h-16 w-16 overflow-hidden rounded-full bg-white/10">
              <Image
                src={testimonial.image}
                alt={testimonial.author}
                fill
                className="object-cover"
                sizes="64px"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <p className="mt-4 text-muted-foreground">&ldquo;{testimonial.quote}&rdquo;</p>
            <h3 className="mt-3 font-medium text-white">- {testimonial.author}</h3>
          </Card>
        ))}
      </section>

      <Card className="mx-auto max-w-xl space-y-4">
        <h2 className="text-xl font-semibold text-white">Submit Your Testimonial</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input id="name" placeholder="Your Name" required />
          <Textarea id="message" placeholder="Your Testimonial" required />
          <Button type="submit">Submit</Button>
        </form>
        {confirmation && <p className="text-sm text-primary">{confirmation}</p>}
      </Card>

      <footer className="text-center text-sm text-muted-foreground">LEARN - BUILD - LEAD</footer>
    </div>
  );
}
