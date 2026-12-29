"use client";

import React, { useState } from "react";
import { OffsetButton } from "@/components/ui/Buttons";
import { FooterGame } from "@/components/layout/FooterGame";

export default function AccountPage() {
  const [signedIn, setSignedIn] = useState(false);

  return (
    <div className="bg-[#fef7e6] min-h-screen pt-32 md:pt-40">
      <section className="px-[var(--gutter)] pb-24">
        <div className="max-w-[480px] mx-auto rounded-[24px] bg-white border border-[#0e0e0e] p-8 md:p-10 text-center">
          <h1 className="text-[36px] uppercase font-normal leading-tight mb-3">
            {signedIn ? "Welcome back!" : "Your Account"}
          </h1>
          <p className="text-[15px] text-[#0e0e0e]/75 mb-7">
            {signedIn
              ? "Manage your active candrynks subscriptions, swap flavors, or review past orders."
              : "Sign in to manage your orders, pause or swap subscriptions, and unlock drops."}
          </p>

          {signedIn ? (
            <div className="space-y-4 text-left">
              <div className="p-4 rounded-[14px] bg-[#acd084]/40 border border-[#195e1c]/40">
                <div className="text-[12px] uppercase tracking-wider font-medium text-[#195e1c]">
                  Demo Session
                </div>
                <p className="text-[14px] mt-1">
                  No active subscriptions yet. Grab a 24-pack and save 10%!
                </p>
              </div>
              <OffsetButton href="/subscribe" bgColor="#f15b40" fullWidth>
                Explore subscriptions
              </OffsetButton>
              <button
                type="button"
                onClick={() => setSignedIn(false)}
                className="w-full py-2 text-[14px] underline cursor-pointer"
              >
                Sign out
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSignedIn(true);
              }}
              className="space-y-4 text-left"
            >
              <div>
                <label className="block text-[12px] uppercase tracking-wider font-medium mb-1.5">
                  Email
                </label>
                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  className="w-full h-12 px-4 rounded-[12px] border border-[#0e0e0e] bg-[#fef7e6] text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[12px] uppercase tracking-wider font-medium mb-1.5">
                  Password
                </label>
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  className="w-full h-12 px-4 rounded-[12px] border border-[#0e0e0e] bg-[#fef7e6] text-[15px]"
                />
              </div>
              <div className="pt-2">
                <OffsetButton type="submit" bgColor="#ffd372" textColor="#0e0e0e" fullWidth>
                  Sign in
                </OffsetButton>
              </div>
            </form>
          )}
        </div>
      </section>

      <FooterGame />
    </div>
  );
}
