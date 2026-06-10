"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-semibold text-white">We Value Your Feedback</h1>
        <p className="mt-2 text-muted-foreground">Your thoughts help us improve!</p>
      </header>

      <Card>
        <h2 className="mb-6 text-xl font-semibold text-white">Give Us Your Feedback</h2>

        {submitted ? (
          <p className="text-center text-primary">Thank you for your feedback!</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-white">
                Name:
              </label>
              <Input id="name" name="name" placeholder="Your Name" required />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-white">
                Email:
              </label>
              <Input id="email" name="email" type="email" placeholder="Your Email" required />
            </div>

            <div className="space-y-2">
              <label htmlFor="rating" className="text-sm font-medium text-white">
                Rating:
              </label>
              <select
                id="rating"
                name="rating"
                required
                defaultValue=""
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
              >
                <option value="" disabled>
                  Select Rating
                </option>
                <option value="5">Excellent</option>
                <option value="4">Good</option>
                <option value="3">Average</option>
                <option value="2">Below Average</option>
                <option value="1">Poor</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="comments" className="text-sm font-medium text-white">
                Comments:
              </label>
              <Textarea id="comments" name="comments" rows={5} placeholder="Your Comments" required />
            </div>

            <Button type="submit" className="w-full">
              Submit Feedback
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}
