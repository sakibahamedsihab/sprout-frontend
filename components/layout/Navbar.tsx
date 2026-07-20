"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Leaf, Menu, X, User as UserIcon, LogOut, Sparkles, Stethoscope } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "../ui/Button";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  const navLinks = session
    ? [
        { href: "/", label: "Home" },
        { href: "/explore", label: "Explore" },
        { href: "/matchmaker", label: "Matchmaker" },
        { href: "/plant-doctor", label: "Plant Doctor" },
        { href: "/items/manage", label: "Manage Plants" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/explore", label: "Explore" },
        { href: "/about", label: "About" },
      ];

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-[var(--color-surface)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" onClick={closeMobileMenu}>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-light)]/20 text-[var(--color-primary)]">
              <Leaf className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[var(--color-foreground)]">
              Sprout
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isAI = link.href === "/matchmaker" || link.href === "/plant-doctor";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-all ${
                    isAI
                      ? "text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-100 shadow-sm"
                      : pathname === link.href
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-muted)] hover:text-[var(--color-primary)]"
                  }`}
                >
                  {link.href === "/matchmaker" && <Sparkles className="h-4 w-4" />}
                  {link.href === "/plant-doctor" && <Stethoscope className="h-4 w-4" />}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            {!isPending && (
              session ? (
                <div className="flex items-center gap-4">
                  <Link href="/items/add">
                    <Button variant="secondary" size="sm">Add Plant</Button>
                  </Link>
                  <div className="relative">
                    <button
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-light)] focus:ring-offset-2 overflow-hidden"
                    >
                      {session.user.image ? (
                        <img src={session.user.image} alt={session.user.name || "User"} className="h-full w-full object-cover" />
                      ) : (
                        session.user.name?.charAt(0).toUpperCase() || <UserIcon className="h-4 w-4" />
                      )}
                    </button>
                    {isUserMenuOpen && (
                      <div className="absolute right-0 mt-2 w-48 rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
                        <div className="px-4 py-2 border-b border-[var(--color-border)]">
                          <p className="text-sm font-medium text-[var(--color-foreground)] truncate">{session.user.name}</p>
                          <p className="text-xs text-[var(--color-muted)] truncate">{session.user.email}</p>
                        </div>
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                        >
                          <LogOut className="h-4 w-4" /> Logout
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/login">
                    <Button variant="ghost" size="sm">Log in</Button>
                  </Link>
                  <Link href="/register">
                    <Button size="sm">Sign up</Button>
                  </Link>
                </div>
              )
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-[var(--color-foreground)]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navLinks.map((link) => {
              const isAI = link.href === "/matchmaker" || link.href === "/plant-doctor";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium transition-colors ${
                    isAI
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-100/50 mt-1 mb-1"
                      : pathname === link.href
                      ? "bg-[var(--color-primary-light)]/10 text-[var(--color-primary)]"
                      : "text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-foreground)]"
                  }`}
                >
                  {link.href === "/matchmaker" && <Sparkles className="h-5 w-5" />}
                  {link.href === "/plant-doctor" && <Stethoscope className="h-5 w-5" />}
                  {link.label}
                </Link>
              );
            })}
            
            {session ? (
              <>
                <Link
                  href="/items/add"
                  onClick={closeMobileMenu}
                  className="block rounded-md px-3 py-2 text-base font-medium text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-foreground)]"
                >
                  Add Plant
                </Link>
                <button
                  onClick={() => {
                    closeMobileMenu();
                    handleLogout();
                  }}
                  className="block w-full text-left rounded-md px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-4 border-t border-[var(--color-border)]">
                <Link href="/login" onClick={closeMobileMenu}>
                  <Button variant="ghost" className="w-full">Log in</Button>
                </Link>
                <Link href="/register" onClick={closeMobileMenu}>
                  <Button className="w-full">Sign up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
