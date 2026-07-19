"use client";

import Link from "next/link";
import { Leaf, Hash, Camera, Share2, Send } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { useState } from "react";
import { useToast } from "../ui/useToast";

export function Footer() {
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
    <footer className="bg-gray-50 border-t border-[var(--color-border)]">
      <div className="container mx-auto px-4 max-w-7xl py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[var(--color-foreground)]">
                Sprout
              </span>
            </Link>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed max-w-xs">
              Your community marketplace for buying, selling, and caring for beautiful plants. Join the green revolution.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors">
                <Camera className="h-5 w-5" />
              </a>
              <a href="#" className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors">
                <Hash className="h-5 w-5" />
              </a>
              <a href="#" className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-[var(--color-foreground)] mb-4">Explore</h3>
            <ul className="space-y-3 text-sm text-[var(--color-muted)]">
              <li><Link href="/explore?category=indoor" className="hover:text-[var(--color-primary)] transition-colors">Indoor Plants</Link></li>
              <li><Link href="/explore?category=outdoor" className="hover:text-[var(--color-primary)] transition-colors">Outdoor Plants</Link></li>
              <li><Link href="/explore?category=succulent" className="hover:text-[var(--color-primary)] transition-colors">Succulents</Link></li>
              <li><Link href="/explore?category=rare" className="hover:text-[var(--color-primary)] transition-colors">Rare Finds</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-[var(--color-foreground)] mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-[var(--color-muted)]">
              <li><Link href="/about" className="hover:text-[var(--color-primary)] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--color-primary)] transition-colors">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--color-primary)] transition-colors">Blog</Link></li>
              <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-[var(--color-foreground)] mb-4">Stay in the loop</h3>
            <p className="text-sm text-[var(--color-muted)] mb-4">
              Get plant care tips and exclusive offers delivered to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white"
              />
              <Button type="submit" isLoading={isLoading} className="w-full flex items-center justify-center gap-2">
                Subscribe <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--color-muted)]">
            © {new Date().getFullYear()} Sprout Marketplace. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-[var(--color-muted)]">
            <a href="#" className="hover:text-[var(--color-foreground)] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--color-foreground)] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
