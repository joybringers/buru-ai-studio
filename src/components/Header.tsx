"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { creditsToGBP } from "@/config";
import { useUser } from "@/context/UserContext";
import TopUpModal from "@/components/TopUpModal";
import BuruLogo from "@/components/BuruLogo";
import { useSignInModal } from "@/context/SignInModalContext";

export default function Header() {
  const { balance, monthlySpent, monthlyCap } = useUser();
  const { data: session } = useSession();
  const pathname = usePathname();
  const [showTopUp, setShowTopUp] = useState(false);
  const { open: openSignIn } = useSignInModal();
  const capPct = Math.min((monthlySpent / monthlyCap) * 100, 100);
  const nearCap = capPct >= 80;

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <>
      <header className="sticky top-0 z-30 backdrop-blur-md"
        style={{
          background: "rgba(10,12,32,0.92)",
          borderBottom: "1px solid rgba(106,76,255,0.25)",
          boxShadow: "0 1px 0 0 rgba(106,76,255,0.08), 0 4px 24px rgba(0,0,0,0.4)",
        }}>
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">

          {/* Left: logo + nav */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center text-sm" style={{ textDecoration: "none" }}>
              <BuruLogo />
            </Link>

            <nav className="hidden sm:flex items-center gap-1 text-sm">
              {[
                { href: "/studio", label: "Studio" },
                { href: "/pricing", label: "Pricing" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${
                    isActive(href)
                      ? "text-white bg-[#1E2550]"
                      : "text-[#C4CCF0] hover:text-white hover:bg-[#1E2550]/60"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: balance + auth */}
          <div className="flex items-center gap-3 text-sm">
            {session?.user && (
              <>
                {/* Monthly cap bar */}
                <div className="hidden lg:flex items-center gap-2">
                  <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.08)" }}>
                    <div
                      className={`h-full rounded-full transition-all ${nearCap ? "bg-amber-400" : ""}`}
                      style={{ width: `${capPct}%`, ...(!nearCap ? { background: "linear-gradient(90deg, #6A4CFF, #A88FFF)" } : {}) }}
                    />
                  </div>
                  <span className={`text-xs font-medium ${nearCap ? "text-amber-400" : "text-[#7B84B8]"}`}>
                    {monthlySpent}/{monthlyCap}
                  </span>
                </div>

                {/* Credits */}
                <button
                  onClick={() => setShowTopUp(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all"
                  style={{
                    background: "rgba(106,76,255,0.12)",
                    border: "1px solid rgba(106,76,255,0.3)",
                  }}
                >
                  <span className="font-bold text-white text-xs">{balance} cr</span>
                  <span className="text-[#8B94C8] text-xs">{creditsToGBP(balance)}</span>
                  <span className="text-xs font-semibold text-[#A88FFF] border-l pl-1.5 ml-0.5"
                    style={{ borderColor: "rgba(106,76,255,0.3)" }}>+ Top up</span>
                </button>

                <div className="flex items-center gap-2 pl-2" style={{ borderLeft: "1px solid rgba(255,255,255,.1)" }}>
                  <span className="text-xs text-[#7B84B8] max-w-[100px] truncate hidden lg:block">
                    {session.user.email}
                  </span>
                  <button
                    onClick={() => signOut({ callbackUrl: "/auth/signin" })}
                    className="text-xs text-[#7B84B8] hover:text-white transition-colors"
                  >
                    Sign out
                  </button>
                </div>
              </>
            )}

            {!session?.user && (
              <div className="flex items-center gap-2">
                <button
                  onClick={openSignIn}
                  className="text-xs text-[#C4CCF0] hover:text-white transition-colors px-3 py-1.5"
                >
                  Sign in
                </button>
                <button
                  onClick={openSignIn}
                  className="text-xs font-semibold px-4 py-1.5 rounded-lg transition-all"
                  style={{
                    background: "linear-gradient(135deg, #6A4CFF, #A88FFF)",
                    color: "#fff",
                    boxShadow: "0 0 16px rgba(106,76,255,0.4)",
                  }}
                >
                  Start for free
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {showTopUp && <TopUpModal onClose={() => setShowTopUp(false)} />}
    </>
  );
}
