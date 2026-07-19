"use client";

import { useState } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { useToast } from "../ui/useToast";
import { Send } from "lucide-react";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/contact/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        toast({ message: "Thanks for subscribing!", type: "success" });
        setEmail("");
      } else {
        throw new Error();
      }
    } catch (err) {
      toast({ message: "Failed to subscribe. Try again later.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-[var(--color-primary-light)]/20 rounded-3xl p-8 md:p-16 text-center border border-[var(--color-primary-light)]/30">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-4">
            Get 10% off your first rare plant
          </h2>
          <p className="text-[var(--color-muted)] text-lg mb-8 max-w-2xl mx-auto">
            Join our newsletter for exclusive deals, early access to rare restocks, and expert plant care tips delivered straight to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white h-12 text-base"
              />
            </div>
            <Button type="submit" size="lg" isLoading={isLoading} className="h-12 w-full sm:w-auto">
              Subscribe <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
          <p className="text-xs text-gray-500 mt-4">
            We care about your data. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
